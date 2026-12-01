"""Rechenkontrollen für die neuen Prüfungsaufgaben (fragen_zp2.py, fragen_ap2.py)."""
import datetime as dt
r = lambda x: round(x + 1e-9, 2)
# zp-ao-13 Einspruchsfrist / Wiedereinsetzung
assert dt.date(2026, 2, 12).weekday() < 5 and dt.date(2026, 4, 20).weekday() < 5
# zp-ao-21 Zinsen: volle Monate 01.04.2025 bis 20.06.2026
monate = (2026 - 2025) * 12 + (6 - 4)  # 01.04.2025 -> 01.06.2026 = 14 volle Monate, Juni unvollständig
assert monate == 14 and r(10000 * 0.0015 * 14) == 210
assert r(6000 * 0.005 * 4) == 120                                   # zp-ao-22
assert r(2380 / 1.19) == 2000 and r(2380 - 2000) == 380             # zp-stb-19 / 25
assert r(89.25 / 119 * 19) == 14.25                                 # zp-stb-22
assert r(1785 / 119 * 19) == 285 and r(4760 / 119 * 19) == 760      # zp-stb-23 / 21
assert 19000 - 12500 == 6500                                        # zp-stb-24
assert r(595 / 1.19) == 500 and r(595 - 500) == 95                  # zp-stb-26
assert r(50000 * 0.03) == 1500 and r(1500 * 0.19) == 285            # zp-stb-27
an = r(3000 * (0.073 + 0.0145 + 0.024 + 0.093 + 0.013)); ag = r(3000 * (0.073 + 0.0145 + 0.018 + 0.093 + 0.013))
assert an == 652.5 and ag == 634.5 and r(3000 - 300 - an) == 2047.5 # zp-stb-28
assert r(2500 / 13 * 9 / 12) == 144.23 and r(2500 * 0.19) == 475 and r(2500 / 13) == 192.31  # zp-stb-29
assert r(690 * 0.19) == 131.1 and r(690 * 1.19) == 821.1           # zp-stb-30
assert r(41200 * 0.01) == 412 and r(412 * 0.8) == 329.6 and r(329.6 * 0.19) == 62.62 and r(412 + 62.62) == 474.62  # zp-stb-31
assert 420 - 60 + 300 == 660                                        # zp-stb-32
assert r(2100 * 0.96) == 2016 and 2016 + 540 == 2556                # zp-stb-33
assert 40 * 20 * 2 * 0.30 == 480                                    # zp-stb-34
assert 120000 + 60000 - 80000 - 30000 == 70000                      # zp-stb-35
print('ZP-Rechnungen ok')
# ---------------- AP ----------------
assert dt.date(2025, 9, 1) and 4260 + 240 == 4500 and r(4500 * 8 / 12) == 3000        # ap-stb-22
zb = r(15340 * 0.05 + (40000 - 15340) * 0.06); assert zb == 2246.6 and r(3000 - zb) == 753.4  # ap-stb-14
akg = 240000 + 240000 * 0.06; assert akg == 254400 and r(akg * 0.02 * 6 / 12) == 2544 and 6000 - 3000 - 2544 == 456  # ap-stb-15
assert 260000 - (200000 - 20000) - 5000 == 75000                                      # ap-stb-16
assert r(9000 * 0.835) == 7515 and r(18000 * 0.165) == 2970 and 18000 - 2970 - 102 == 14928  # ap-stb-17
mb = r((80000 - 24500) * 0.035); assert mb == 1942.5 and r(mb * 4.5) == 8741.25 and r(4 * mb) == 7770  # ap-stb-18
assert r(20000 * 0.19) == 3800                                                        # ap-stb-19
assert r(100000 * 0.15) == 15000 and r(15000 * 0.055) == 825                          # ap-stb-23
assert r(11900 / 1.19 * 0.19) == 1900                                                 # ap-stb-24
assert r(11900 / 1.19) == 10000 and 10000 - 8000 == 2000                              # ap-fibu-11
assert r(4000 / 8 * 6 / 12) == 250 and 4000 - 250 == 3750 and 100000 * 0.96 == 96000  # ap-fibu-12
assert r(238000 / 1.19 * 0.01) == 2000 and 2000 - 1500 == 500                         # ap-fibu-13
assert r(8741.25 - 6000) == 2741.25                                                   # ap-fibu-14
assert 156000 - 36000 == 120000 and r(120000 * 0.6) + 36000 == 108000 and r(120000 * 0.4) == 48000  # ap-fibu-16
d = (1000 + 2400 + 1300) / 400; assert d == 11.75 and r(150 * d) == 1762.5 and 150 * 11 == 1650 and r(1762.5 - 1650) == 112.5  # ap-fibu-17
assert 1200 - 300 == 900 and 50000 + 20000 + 5000 == 75000 and r(3000 / 6 * 4) == 2000  # ap-fibu-18/19/20
assert (dt.date(2026, 6, 14) - dt.date(2026, 4, 15)).days == 60 and r(10000 * 0.1027 * 60 / 365) == 168.82  # ap-wiso-10
print('AP-Rechnungen ok')
