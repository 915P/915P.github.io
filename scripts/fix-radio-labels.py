#!/usr/bin/env python3
"""把三张数据分片里的地区标签统一成「中国台湾 / 中国香港 / 中国澳门」。

只改**地区标签**，不碰专有名词与引文：
  * intl.json   -> eibi.codes.itu / tgt 的码译名、eibi.codes.site 里值恰为
                   "Taiwan"/"Hong Kong"/"Macau" 的发射站地区名
  * dtmb.json   -> dtmb.prov 的省值与键、dtmb.cities 的键（港澳台三处）
  * region.json -> local.fm/mw 的 prov（现无港澳台行，留作兜底，整值精确匹配）

用法：python3 scripts/fix-radio-labels.py [--check]
  --check 只报告将要改什么、不写盘。
改完仍需浏览器硬刷（?v=）才看得到。
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "public" / "data" / "radio"

ZH = {"台湾": "中国台湾", "香港": "中国香港", "澳门": "中国澳门"}
SITE = {"Taiwan": "中国台湾", "Hong Kong": "中国香港", "Macau": "中国澳门", "Macao": "中国澳门"}

check = "--check" in sys.argv
report = []


def load(name):
    p = DATA / f"{name}.json"
    return p, json.loads(p.read_text(encoding="utf-8"))


def dump(path, obj):
    if not check:
        path.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")),
                        encoding="utf-8")


def patch_map(d, tag, table=None):
    """整值精确匹配的码表：值命中表就整体替换。"""
    table = ZH if table is None else table
    for k, v in list(d.items()):
        if isinstance(v, str) and v in table:
            report.append(f"{tag}[{k}] {v} -> {table[v]}")
            d[k] = table[v]


# ---------------- intl ----------------
p, d = load("intl")
codes = (d.get("eibi") or {}).get("codes") or {}
for key in ("itu", "tgt"):
    if key in codes:
        patch_map(codes[key], f"intl eibi.codes.{key}")
if "site" in codes:                                   # 发射站列里的纯地区名（英文）
    patch_map(codes["site"], "intl eibi.codes.site", SITE)
dump(p, d)

# ---------------- dtmb ----------------
p, d = load("dtmb")
dtmb = d.get("dtmb") or {}
prov, cities = dtmb.get("prov") or {}, dtmb.get("cities") or {}
for zh, new in ZH.items():
    # prov = {城市: 省}：值和键都要换（港澳台单城即省）
    for city, pv in list(prov.items()):
        if pv == zh:
            report.append(f"dtmb.prov[{city}] 省值 {pv} -> {new}")
            prov[city] = new
    if zh in prov:
        prov[new] = prov.pop(zh)
        report.append(f"dtmb.prov 键 {zh} -> {new}")
    if zh in cities:
        cities[new] = cities.pop(zh)
        report.append(f"dtmb.cities 键 {zh} -> {new}（频道 {len(cities[new])} 条）")
dump(p, d)

# ---------------- region ----------------
p, d = load("region")
for kind in ("fm", "mw"):
    for row in (d.get("local") or {}).get(kind, []):
        if row.get("prov") in ZH:
            report.append(f"region local.{kind} prov {row['prov']} -> {ZH[row['prov']]}")
            row["prov"] = ZH[row["prov"]]
dump(p, d)

print("\n".join(report) if report else "无需改动")
print(("[check] 未写盘" if check else "已写盘") + f"，共 {len(report)} 处")