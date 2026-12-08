# Workbook cells inspected before implementation

Source SHA256: 1afa718f495b21cf76a668f906d44c615606c06a6eb4a0f44810b7a814a24dae. Cached sample values below identify the source; independent expected values come from details-oracle.json. Shared OOXML formulas are expanded without altering their references. Blank source values are shown explicitly.

The full catalog extraction, including absent prices and original row numbers, is in ../catalog-additions.json. It was read directly from the original XLSX, not inferred from the current database.

## BRADSMART

| Cell | Original formula | Cached sample |
| --- | --- | --- |
| B12 |  | H |
| C12 | IF($B$5=$AS$25,VLOOKUP(B8,AS15:AV21,2,FALSE),IF($B$5=$AS$26,VLOOKUP(B8,$BB$34:$BJ$41,7,FALSE),IF($B$5=$AS$27,VLOOKUP(B8,$BH$20:$BL$26,3,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,3,FALSE),0)))) | 350 |
| D12 |  | MM |
| E12 |  | NEMA 12 |
| B13 |  | W |
| C13 | IF($B$5=$AS$25,VLOOKUP(B8,AS15:AV21,3,FALSE),IF($B$5=$AS$26,VLOOKUP(B8,$BB$34:$BJ$41,8,FALSE),IF($B$5=$AS$27,VLOOKUP(B8,$BH$20:$BL$26,4,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,4,FALSE),0)))) | 240 |
| D13 |  | MM |
| E13 |  | (blank) |
| B14 |  | D |
| C14 | IF($B$5=$AS$25,VLOOKUP(B8,AS15:AV21,4,FALSE),IF($B$5=$AS$26,VLOOKUP(B8,$BB$34:$BJ$41,9,FALSE),IF($B$5=$AS$27,VLOOKUP(B8,$BH$20:$BL$26,5,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,5,FALSE),0)))) | 90 |
| D14 |  | MM |
| E14 |  | (blank) |
| AS15 |  | 15A-100A |
| AT15 | SUM(W21:W38)/2+150+J19+70+130 | 350 |
| AU15 | 120+J21*2+K19+120 | 240 |
| AV15 | L19+50+40 | 90 |
| AW15 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| AX15 | 150*R21*H21*G21 | 0 |
| AY15 | 0.4*(E47+E50) | 1119.5117865606019 |
| AZ15 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| AQ16 |  | WT/mm2 |
| AS16 |  | 125A-250A |
| AT16 | SUM(W21:W38)/2+200+J19+50+130 | 380 |
| AU16 | 120+J21*2+K19+120 | 240 |
| AV16 | L19+40+55 | 95 |
| AW16 | H19*(220+SUM(W21:W38)/2)*R19 | 0 |
| AX16 | 200*R21*H21*G21 | 0 |
| AY16 | 0.4*(E47+E50) | 1119.5117865606019 |
| AZ16 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| BB16 |  | METALCLAD ELECTRIC CORPORATION |
| BH16 |  | MTS COMPUTATIONS |
| B17 |  | BODY (MM2) |
| C17 | (C12*C14)*2+(C12*C13)*2+2*(C13*C14) | 274200 |
| D17 |  | (blank) |
| E17 |  | (blank) |
| Z17 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),$Z$81,IF($B$5=$AS$26,IF(OR(B8=BB38,B8=BB39,B8=BB40),Z111,Z97),IF($B$5=$AS$27,IF(OR(B8=BH24,B8=BH25,B8=BH26),Z116,Z102),IF(OR(B8=AS20,B8=AS21,B8=AS19,B8=BE55,B8=BE56,B8=BE57,B8=BE58),Z107,Z93)))) | Fabricated and assembled in NEMA 12 enclosure using G.I.  ( ga # 16 ), w/ grounding bus, w/ rubber, w/ chassis, w/ deadfront, powder coated finished complete w/ universal lugs. |
| AA17 |  | (blank) |
| AB17 |  | (blank) |
| AC17 |  | (blank) |
| AD17 |  | (blank) |
| AE17 |  | (blank) |
| AF17 |  | (blank) |
| AG17 |  | (blank) |
| AQ17 | AP17/AK17 | 9.722222222222223e-06 |
| AS17 |  | 300A-400A |
| AT17 | SUM(W21:W38)/2+250+J19+50+150 | 450 |
| AU17 | 200+J21*2+K19+200 | 400 |
| AV17 | L19+30+55+20 | 105 |
| AW17 | H19*(220+SUM(W21:W38)/2)*R19 | 0 |
| AX17 | 240*R21*H21*G21 | 0 |
| AY17 | 0.4*(E47+E50) | 1119.5117865606019 |
| AZ17 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| B18 |  | Dead Front (MM2) |
| C18 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,C12*C13) | 84000 |
| D18 |  | (blank) |
| E18 |  | (blank) |
| Z18 |  | (blank) |
| AA18 |  | (blank) |
| AB18 |  | (blank) |
| AC18 |  | (blank) |
| AD18 |  | (blank) |
| AE18 |  | (blank) |
| AF18 |  | (blank) |
| AG18 |  | (blank) |
| AQ18 | AP18/AK18 | 9.722222222222223e-06 |
| AS18 |  | 500A-600A |
| AT18 | SUM(W21:W38)/2+300+J19+50+170 | 520 |
| AU18 | 250+J21*2+K19+250 | 500 |
| AV18 | L19+50+55+20 | 125 |
| AW18 | H19*(220+SUM(W21:W38)/2)*R19 | 0 |
| AX18 | 240*R21*H21*G21 | 0 |
| AY18 | 0.4*(E47+E50) | 1119.5117865606019 |
| AZ18 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| BB18 |  | ATS WITH ENCLOSURE, WITH INTELLIGENCE SYSTEM |
| BE18 |  | APRIL 2011 PRICE LIST |
| B19 |  | ACRYLYC DEADFRONT |
| C19 | C12*C13 | 84000 |
| D19 |  | (blank) |
| E19 |  | (blank) |
| G19 |  | 1 |
| H19 |  | (blank) |
| I19 |  | (blank) |
| J19 |  | (blank) |
| K19 |  | (blank) |
| L19 |  | (blank) |
| M19 |  | (blank) |
| N19 |  | (blank) |
| O19 |  | (blank) |
| P19 |  | (blank) |
| Q19 |  | (blank) |
| R19 |  | (blank) |
| S19 |  | (blank) |
| T19 | VLOOKUP($B$5,$AS$25:$AU$30,3,FALSE) | 0 |
| U19 | IF($B$5=$AS$25,VLOOKUP($B$8,$AS$15:$AX$21,5,FALSE),IF($B$5=$AS$26,VLOOKUP($B$8,$BB$34:$BG$41,6,FALSE),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BL$26,2,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,2,FALSE),0)))) | 0 |
| V19 | VLOOKUP($B$5,$AS$25:$AS$28:$AS$25:$AU$28,2,FALSE) | 0 |
| W19 | K19 | 0 |
| X19 | T19+U19+V19 | 0 |
| Z19 |  | (blank) |
| AA19 |  | (blank) |
| AB19 |  | (blank) |
| AC19 |  | (blank) |
| AD19 |  | (blank) |
| AE19 |  | (blank) |
| AF19 |  | (blank) |
| AG19 |  | (blank) |
| AQ19 | AP19/AK19 | 1.0069444444444445e-05 |
| AS19 |  | 700A-1600A |
| AT19 | SUM(W21:W38)/2+500+J19+100+300 | 900 |
| AU19 | 300+J21*2+K19+300 | 600 |
| AV19 | L19+100+600 | 700 |
| AW19 | H19*(220+SUM(W21:W38)/1)*R19 | 0 |
| AX19 | 300*R21*H21*G21 | 0 |
| AY19 | 0.4*(E47+E50) | 1119.5117865606019 |
| AZ19 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| BB19 |  | RATING |
| BC19 |  | CAT. # |
| BD19 |  | PRICE 220V |
| BE19 |  | PRICE 480V |
| BF19 |  | ENCLOSURE SIZE |
| BH19 |  | RATING |
| BI19 |  | MAIN BUSBAR |
| BJ19 |  | H |
| BK19 |  | W |
| BL19 |  | D |
| BM19 |  | COST OF LABOR |
| BN19 |  | MARK UP |
| BO19 |  | MECHANICAL INT |
| BP19 |  | BUSBAR |
| B20 |  | CANOPY |
| C20 | (165+C13)*(65+C13) | 123525 |
| D20 |  | (blank) |
| E20 |  | (blank) |
| G20 |  | BRANCHES |
| H20 |  | (blank) |
| I20 |  | (blank) |
| J20 |  | (blank) |
| K20 |  | (blank) |
| L20 |  | (blank) |
| M20 |  | (blank) |
| N20 |  | (blank) |
| O20 |  | (blank) |
| P20 |  | (blank) |
| Q20 |  | (blank) |
| R20 |  | (blank) |
| S20 |  | (blank) |
| T20 |  | (blank) |
| U20 |  | (blank) |
| V20 |  | (blank) |
| W20 |  | (blank) |
| X20 |  | (blank) |
| Z20 | IF($B$5=$AS$28,"RATING :","MAIN :") | MAIN : |
| AA20 | G19 | 1 |
| AB20 | IF(I19="","",I19) | (blank) |
| AC20 | IF(H19=3,"3P",IF(H19=2,"2P",IF(H19=1,"1P",IF(H19=4,"4P","")))) | (blank) |
| AD20 | IF(AC20="1P","230V",G5) | 230V |
| AE20 | IF($AF$20="","",IF(OR(AD20=$AW$32,AD20=$AW$33,AD20=$AW$34),N19,O19)) | (blank) |
| AF20 | IF(AG20="","",VLOOKUP(AG20,$M$45:$T$2946,8,FALSE)) | (blank) |
| AG20 | IF(M19="","",M19) | (blank) |
| AQ20 | AP20/AK20 | 1.388888888888889e-05 |
| AS20 |  | 2000A-3200A |
| AT20 | SUM(W21:W38)/1+500+J19+200+400 | 1100 |
| AU20 | 400+K19+250 | 650 |
| AV20 | L19+250+700 | 950 |
| AW20 | H19*(2000+SUM(W21:W38)/1)*R19 | 0 |
| AX20 | 500*R21*H21*G21 | 0 |
| AY20 | 0.4*(E47+E50) | 1119.5117865606019 |
| AZ20 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| BB20 |  | 60AT/60AF |
| BC20 |  | EZD |
| BD20 |  | 30240 |
| BE20 |  | 36540 |
| BF20 |  | 23" X 20" X 12" |
| BH20 |  | 20A-100A |
| BI20 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BJ20 | SUM(W21:W38)/2+240+J19+70+130 | 440 |
| BK20 | 100+K19+50+K19+100 | 250 |
| BL20 | L19+50+40 | 90 |
| BM20 | 0.4*(E47+E50) | 1119.5117865606019 |
| BN20 | 0.2*E47+0.15*(E48+E49+E50) | 559.7558932803009 |
| BO20 |  | 200 |
| BP20 | 150*R21*H21*G21 | 0 |
| BQ20 |  | BRANCES BUSBAR |
| B21 |  | Cover (MM2) |
| C21 | C12*C13 | 84000 |
| D21 | IF($E$12=$AO$88,IF(OR(B8=AS19,B8=AS20,B8=AS21,B8=BH24,B8=BH25,B8=BH26,B8=BB38,B8=BB40,B8=BB39,B8=BE55,B8=BE56,B8=BE57,B8=BE58),AJ103,AJ102),IF(OR(B8=AS19,B8=AS20,B8=AS21,B8=BH24,B8=BH25,B8=BH26,B8=BB38,B8=BB40,B8=BB39,B8=BE55,B8=BE56,B8=BE57,B8=BE58),AJ96,AJ95)) | G.I.  ( ga # 16 ) |
| E21 |  | (blank) |
| G21 |  | (blank) |
| H21 |  | (blank) |
| I21 |  | (blank) |
| J21 |  | (blank) |
| K21 |  | (blank) |
| L21 |  | (blank) |
| M21 |  | (blank) |
| N21 |  | (blank) |
| O21 |  | (blank) |
| P21 |  | (blank) |
| Q21 |  | (blank) |
| R21 |  | (blank) |
| S21 |  | (blank) |
| T21 | Q21*G21 | 0 |
| U21 | IF($B$5=$AS$25,VLOOKUP($B$8,AS15:$AX$21,6,FALSE),IF($B$5=$AS$26,IF(OR($G$5=$AW$32,$G$5=$AW$33,$G$5=$AW$34,$G$5=$AW$38,$G$5=$AW$39,$G$5=$AW$40,$G$5=$AW$41),VLOOKUP($B$8,$BB$34:$BO$40,13,FALSE),VLOOKUP($B$8,$BB$34:$BO$40,14,FALSE)),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BP$26,9,FALSE)))) | 0 |
| V21 | S21*G21 | 0 |
| W21 | K21*G21 | 0 |
| X21 | T21+U21+V21 | 0 |
| Z21 |  | BRANCHES : |
| AA21 | IF(G21="","",G21) | (blank) |
| AB21 | IF(I21="","",I21) | (blank) |
| AC21 | IF(H21=3,"3P",IF(H21=2,"2P",IF(H21=1,"1P",IF(H21=4,"4P","")))) | (blank) |
| AD21 | IF(AC21="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE21 | IF(AF21="","",IF(OR(AD21=$AW$32,AD21=$AW$33,AD21=$AW$34),N21,O21)) | (blank) |
| AF21 | IFERROR(IF(AG21="","",VLOOKUP(AG21,$M$45:$T$2946,8,FALSE)),AF20) | (blank) |
| AG21 | IF(M21="","",M21) | (blank) |
| AQ21 | AP21/AK21 | 1.5972222222222224e-05 |
| AS21 |  | 4000A-6000A |
| AT21 | SUM(W21:W38)/1+600+J19+200+400 | 1200 |
| AU21 | 500+K19+250 | 750 |
| AV21 | L19+250+700 | 950 |
| AW21 | H19*(2000+SUM(W21:W38)/1)*R19 | 0 |
| AX21 | 500*R21*H21*G21 | 0 |
| AY21 | 0.4*(E47+E50) | 1119.5117865606019 |
| AZ21 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| BB21 |  | 225AF |
| BC21 |  | EZD, FEV |
| BD21 |  | 34419 |
| BE21 |  | 40719 |
| BF21 |  | 23" X 20" X 12" |
| BH21 |  | 125A-250A |
| BI21 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BJ21 | SUM(W21:W38)/2+270+J19+165 | 435 |
| BK21 | 100+K19+50+K19+100 | 250 |
| BL21 | L19+40+55 | 95 |
| BM21 | 0.4*(E47+E50) | 1119.5117865606019 |
| BN21 | 0.2*E47+0.15*(E48+E49+E50) | 559.7558932803009 |
| BO21 |  | 200 |
| BP21 | 200*R21*H21*G21 | 0 |
| BQ21 | IF(H21=4, "1250", "1150")*G21 | 0 |
| B22 |  | BASE PLATE |
| C22 | C12*80*2 | 56000 |
| D22 |  | (blank) |
| E22 |  | (blank) |
| G22 |  | (blank) |
| H22 |  | (blank) |
| I22 |  | (blank) |
| J22 |  | (blank) |
| K22 |  | (blank) |
| L22 |  | (blank) |
| M22 |  | (blank) |
| N22 |  | (blank) |
| O22 |  | (blank) |
| P22 |  | (blank) |
| Q22 |  | (blank) |
| R22 |  | (blank) |
| S22 |  | (blank) |
| T22 | Q22*G22 | 0 |
| U22 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R22*H22,IF($B$8=$BH$21,200*R22*H22,IF($B$8=$BH$22,200*R22*H22,IF($B$8=$BH$23,240*R22*H22,IF($B$8=$BH$24,300*R22*H22,IF($B$8=$BH$25,500*R22*H22,IF($B$8=$BH$26,(BQ22*R22*H22),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R22*H22,IF($B$8=$AS$16,200*R22*H22,IF($B$8=$AS$17,240*R22*H22,IF($B$8=$AS$18,240*R22*H22,IF($B$8=$AS$19,300*R22*H22,IF($B$8=$AS$20,500*R22*H22,IF($B$8=$AS$21,500*R22*H22,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R22*H22,IF($B$8=$BB$35,200*R22*H22,IF($B$8=$BB$36,240*R22*H22,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R22*H22,IF($G$5=$AW$33,240*R22*H22,IF($G$5=$AW$34,240*R22*H22,200*R22*H22))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R22*H22,IF($G$5=$AW$33,240*R22*H22,IF($G$5=$AW$34,240*R22*H22,600/2*R22*H22))),IF($B$8=$BB$39,600/2*R22*H22,IF($B$8=$BB$40,600/2*R22*H22,0))))))))))*G22 | 0 |
| V22 | S22*G22 | 0 |
| W22 | K22*G22 | 0 |
| X22 | T22+U22+V22 | 0 |
| Z22 |  | (blank) |
| AA22 | IF(G22="","",G22) | (blank) |
| AB22 | IF(I22="","",I22) | (blank) |
| AC22 | IF(H22=3,"3P",IF(H22=2,"2P",IF(H22=1,"1P",IF(H22=4,"4P","")))) | (blank) |
| AD22 | IF(AC22="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE22 | IF(AF22="","",IF(OR(AD22=$AW$32,AD22=$AW$33,AD22=$AW$34),N22,O22)) | (blank) |
| AF22 | IFERROR(IF(AG22="","",VLOOKUP(AG22,$M$45:$T$2946,8,FALSE)),AF21) | (blank) |
| AG22 | IF(M22="","",M22) | (blank) |
| AQ22 | AP22/AK22 | 2.013888888888889e-05 |
| BB22 |  | 400AF |
| BC22 |  | NBD, THJK |
| BD22 |  | 46200 |
| BE22 |  | 52500 |
| BF22 |  | 38" X 28" X 15" |
| BH22 |  | 300A-400A |
| BI22 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BJ22 | SUM(W21:W38)/2+250+J19+380 | 630 |
| BK22 | 100+K19+50+K19+100 | 250 |
| BL22 | L19+30+55+50 | 135 |
| BM22 | 0.4*(E47+E50) | 1119.5117865606019 |
| BN22 | 0.2*E47+0.15*(E48+E49+E50) | 559.7558932803009 |
| BO22 |  | 300 |
| BP22 | 200*R21*H21*G21 | 0 |
| BQ22 | IF(H22=4, "1250", "1150")*G22 | 0 |
| B23 |  | TOTAL AREA (MM2) |
| C23 | AQ85 | 498200 |
| D23 | VLOOKUP($D$21,$AJ$92:$AM$112,4,FALSE) | 0.0007944772910507928 |
| E23 | IF($J$8="",D23*C23,D23*C23*J8) | 395.80858640150495 |
| G23 |  | (blank) |
| H23 |  | (blank) |
| I23 |  | (blank) |
| J23 |  | (blank) |
| K23 |  | (blank) |
| L23 |  | (blank) |
| M23 |  | (blank) |
| N23 |  | (blank) |
| O23 |  | (blank) |
| P23 |  | (blank) |
| Q23 |  | (blank) |
| R23 |  | (blank) |
| S23 |  | (blank) |
| T23 | Q23*G23 | 0 |
| U23 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R23*H23,IF($B$8=$BH$21,200*R23*H23,IF($B$8=$BH$22,200*R23*H23,IF($B$8=$BH$23,240*R23*H23,IF($B$8=$BH$24,300*R23*H23,IF($B$8=$BH$25,500*R23*H23,IF($B$8=$BH$26,(BQ23*R23*H23),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R23*H23,IF($B$8=$AS$16,200*R23*H23,IF($B$8=$AS$17,240*R23*H23,IF($B$8=$AS$18,240*R23*H23,IF($B$8=$AS$19,300*R23*H23,IF($B$8=$AS$20,500*R23*H23,IF($B$8=$AS$21,500*R23*H23,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R23*H23,IF($B$8=$BB$35,200*R23*H23,IF($B$8=$BB$36,240*R23*H23,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R23*H23,IF($G$5=$AW$33,240*R23*H23,IF($G$5=$AW$34,240*R23*H23,200*R23*H23))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R23*H23,IF($G$5=$AW$33,240*R23*H23,IF($G$5=$AW$34,240*R23*H23,600/2*R23*H23))),IF($B$8=$BB$39,600/2*R23*H23,IF($B$8=$BB$40,600/2*R23*H23,0))))))))))*G23 | 0 |
| V23 | S23*G23 | 0 |
| W23 | K23*G23 | 0 |
| X23 | T23+U23+V23 | 0 |
| Z23 |  | (blank) |
| AA23 | IF(G23="","",G23) | (blank) |
| AB23 | IF(I23="","",I23) | (blank) |
| AC23 | IF(H23=3,"3P",IF(H23=2,"2P",IF(H23=1,"1P",IF(H23=4,"4P","")))) | (blank) |
| AD23 | IF(AC23="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE23 | IF(AF23="","",IF(OR(AD23=$AW$32,AD23=$AW$33,AD23=$AW$34),N23,O23)) | (blank) |
| AF23 | IFERROR(IF(AG23="","",VLOOKUP(AG23,$M$45:$T$2946,8,FALSE)),AF22) | (blank) |
| AG23 | IF(M23="","",M23) | (blank) |
| AQ23 | AP23/AK23 | 2.013888888888889e-05 |
| BB23 |  | 600AF |
| BC23 |  | NBD, THJK |
| BD23 |  | 51397.5 |
| BE23 |  | 57697 |
| BF23 |  | 38" X 28" X 15" |
| BH23 |  | 500A-600A |
| BI23 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BJ23 | SUM(W21:W38)/2+300+J19+445 | 745 |
| BK23 | 100+K19+50+K19+100 | 250 |
| BL23 | L19+50+55+40 | 145 |
| BM23 | 0.4*(E47+E50) | 1119.5117865606019 |
| BN23 | 0.2*E47+0.15*(E48+E49+E50) | 559.7558932803009 |
| BO23 |  | 500 |
| BP23 | 240*R21*H21*G21 | 0 |
| BQ23 | IF(H23=4, "1250", "1150")*G23 | 0 |
| B24 |  | TOTAL AREA (IN2) |
| C24 | 0.001548*C23 | 771.2135999999999 |
| D24 |  | (blank) |
| E24 |  | (blank) |
| G24 |  | (blank) |
| H24 |  | (blank) |
| I24 |  | (blank) |
| J24 |  | (blank) |
| K24 |  | (blank) |
| L24 |  | (blank) |
| M24 |  | (blank) |
| N24 |  | (blank) |
| O24 |  | (blank) |
| P24 |  | (blank) |
| Q24 |  | (blank) |
| R24 |  | (blank) |
| S24 |  | (blank) |
| T24 | Q24*G24 | 0 |
| U24 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R24*H24,IF($B$8=$BH$21,200*R24*H24,IF($B$8=$BH$22,200*R24*H24,IF($B$8=$BH$23,240*R24*H24,IF($B$8=$BH$24,300*R24*H24,IF($B$8=$BH$25,500*R24*H24,IF($B$8=$BH$26,(BQ24*R24*H24),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R24*H24,IF($B$8=$AS$16,200*R24*H24,IF($B$8=$AS$17,240*R24*H24,IF($B$8=$AS$18,240*R24*H24,IF($B$8=$AS$19,300*R24*H24,IF($B$8=$AS$20,500*R24*H24,IF($B$8=$AS$21,500*R24*H24,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R24*H24,IF($B$8=$BB$35,200*R24*H24,IF($B$8=$BB$36,240*R24*H24,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R24*H24,IF($G$5=$AW$33,240*R24*H24,IF($G$5=$AW$34,240*R24*H24,200*R24*H24))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R24*H24,IF($G$5=$AW$33,240*R24*H24,IF($G$5=$AW$34,240*R24*H24,600/2*R24*H24))),IF($B$8=$BB$39,600/2*R24*H24,IF($B$8=$BB$40,600/2*R24*H24,0))))))))))*G24 | 0 |
| V24 | S24*G24 | 0 |
| W24 | K24*G24 | 0 |
| X24 | T24+U24+V24 | 0 |
| Z24 |  | (blank) |
| AA24 | IF(G24="","",G24) | (blank) |
| AB24 | IF(I24="","",I24) | (blank) |
| AC24 | IF(H24=3,"3P",IF(H24=2,"2P",IF(H24=1,"1P",IF(H24=4,"4P","")))) | (blank) |
| AD24 | IF(AC24="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE24 | IF(AF24="","",IF(OR(AD24=$AW$32,AD24=$AW$33,AD24=$AW$34),N24,O24)) | (blank) |
| AF24 | IFERROR(IF(AG24="","",VLOOKUP(AG24,$M$45:$T$2946,8,FALSE)),AF23) | (blank) |
| AG24 | IF(M24="","",M24) | (blank) |
| AQ24 | AP24/AK24 | 2.013888888888889e-05 |
| AS24 |  | DESCRIPTION |
| AT24 |  | MAIN LUGS |
| AU24 |  | BREAKER |
| BB24 |  | 800AF |
| BC24 |  | MAL, NS, THKMA |
| BD24 |  | 66066 |
| BE24 |  | 72366 |
| BF24 |  | 62" X 38" X 18" |
| BH24 |  | 700A-1200A |
| BI24 | H19*(1200+SUM(W21:W38)/1)*R19 | 0 |
| BJ24 | SUM(W21:W38)/2+500+J19+1000 | 1500 |
| BK24 | 200+K19+200+K19+200 | 600 |
| BL24 | L19+200+700 | 900 |
| BM24 | 0.28*(E47+E50) | 783.6582505924214 |
| BN24 | 0.2*E47+0.15*(E48+E49+E50) | 559.7558932803009 |
| BO24 |  | 800 |
| BP24 | 300*R21*H21*G21 | 0 |
| BQ24 | IF(H24=4, "1250", "1150")*G24 | 0 |
| B25 |  | METERING >>>> |
| C25 |  | (blank) |
| D25 |  | (blank) |
| E25 |  | CT 50/5A |
| G25 |  | (blank) |
| H25 |  | (blank) |
| I25 |  | (blank) |
| J25 |  | (blank) |
| K25 |  | (blank) |
| L25 |  | (blank) |
| M25 |  | (blank) |
| N25 |  | (blank) |
| O25 |  | (blank) |
| P25 |  | (blank) |
| Q25 |  | (blank) |
| R25 |  | (blank) |
| S25 |  | (blank) |
| T25 | Q25*G25 | 0 |
| U25 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R25*H25,IF($B$8=$BH$21,200*R25*H25,IF($B$8=$BH$22,200*R25*H25,IF($B$8=$BH$23,240*R25*H25,IF($B$8=$BH$24,300*R25*H25,IF($B$8=$BH$25,500*R25*H25,IF($B$8=$BH$26,(BQ25*R25*H25),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R25*H25,IF($B$8=$AS$16,200*R25*H25,IF($B$8=$AS$17,240*R25*H25,IF($B$8=$AS$18,240*R25*H25,IF($B$8=$AS$19,300*R25*H25,IF($B$8=$AS$20,500*R25*H25,IF($B$8=$AS$21,500*R25*H25,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R25*H25,IF($B$8=$BB$35,200*R25*H25,IF($B$8=$BB$36,240*R25*H25,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R25*H25,IF($G$5=$AW$33,240*R25*H25,IF($G$5=$AW$34,240*R25*H25,200*R25*H25))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R25*H25,IF($G$5=$AW$33,240*R25*H25,IF($G$5=$AW$34,240*R25*H25,600/2*R25*H25))),IF($B$8=$BB$39,600/2*R25*H25,IF($B$8=$BB$40,600/2*R25*H25,0))))))))))*G25 | 0 |
| V25 | S25*G25 | 0 |
| W25 | K25*G25 | 0 |
| X25 | T25+U25+V25 | 0 |
| Z25 |  | (blank) |
| AA25 | IF(G25="","",G25) | (blank) |
| AB25 | IF(I25="","",I25) | (blank) |
| AC25 | IF(H25=3,"3P",IF(H25=2,"2P",IF(H25=1,"1P",IF(H25=4,"4P","")))) | (blank) |
| AD25 | IF(AC25="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE25 | IF(AF25="","",IF(OR(AD25=$AW$32,AD25=$AW$33,AD25=$AW$34),N25,O25)) | (blank) |
| AF25 | IFERROR(IF(AG25="","",VLOOKUP(AG25,$M$45:$T$2946,8,FALSE)),AF24) | (blank) |
| AG25 | IF(M25="","",M25) | (blank) |
| AQ25 | AP25/AK25 | 2.4305555555555554e-05 |
| AS25 |  | PANELBOARD |
| AT25 | S19 | 0 |
| AU25 | Q19 | 0 |
| BB25 |  | 1000AF |
| BC25 |  | MAL, NS, THKMA |
| BD25 |  | 72765 |
| BE25 |  | 79065 |
| BF25 |  | 72" X 38" X 25" |
| BH25 |  | 1600A-3200A |
| BI25 | H19*(2400+SUM(W21:W38)/1)*R19 | 0 |
| BJ25 | SUM(W21:W38)/2+700+J19+1000 | 1700 |
| BK25 | 200+K19+200+K19+200 | 600 |
| BL25 | L19+400+700 | 1100 |
| BM25 | 0.28*(E47+E50) | 783.6582505924214 |
| BN25 | 0.2*E47+0.15*(E48+E49+E50) | 559.7558932803009 |
| BO25 |  | 1200 |
| BP25 | 500*R21*H21*G21 | 0 |
| BQ25 | IF(H25=4, "1250", "1150")*G25 | 0 |
| B26 |  | SUB TOTAL |
| C26 |  | (blank) |
| D26 |  | (blank) |
| E26 | SUM(E17:E25) | 395.80858640150495 |
| G26 |  | (blank) |
| H26 |  | (blank) |
| I26 |  | (blank) |
| J26 |  | (blank) |
| K26 |  | (blank) |
| L26 |  | (blank) |
| M26 |  | (blank) |
| N26 |  | (blank) |
| O26 |  | (blank) |
| P26 |  | (blank) |
| Q26 |  | (blank) |
| R26 |  | (blank) |
| S26 |  | (blank) |
| T26 | Q26*G26 | 0 |
| U26 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R26*H26,IF($B$8=$BH$21,200*R26*H26,IF($B$8=$BH$22,200*R26*H26,IF($B$8=$BH$23,240*R26*H26,IF($B$8=$BH$24,300*R26*H26,IF($B$8=$BH$25,500*R26*H26,IF($B$8=$BH$26,(BQ26*R26*H26),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R26*H26,IF($B$8=$AS$16,200*R26*H26,IF($B$8=$AS$17,240*R26*H26,IF($B$8=$AS$18,240*R26*H26,IF($B$8=$AS$19,300*R26*H26,IF($B$8=$AS$20,500*R26*H26,IF($B$8=$AS$21,500*R26*H26,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R26*H26,IF($B$8=$BB$35,200*R26*H26,IF($B$8=$BB$36,240*R26*H26,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R26*H26,IF($G$5=$AW$33,240*R26*H26,IF($G$5=$AW$34,240*R26*H26,200*R26*H26))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R26*H26,IF($G$5=$AW$33,240*R26*H26,IF($G$5=$AW$34,240*R26*H26,600/2*R26*H26))),IF($B$8=$BB$39,600/2*R26*H26,IF($B$8=$BB$40,600/2*R26*H26,0))))))))))*G26 | 0 |
| V26 | S26*G26 | 0 |
| W26 | K26*G26 | 0 |
| X26 | T26+U26+V26 | 0 |
| Z26 |  | (blank) |
| AA26 | IF(G26="","",G26) | (blank) |
| AB26 | IF(I26="","",I26) | (blank) |
| AC26 | IF(H26=3,"3P",IF(H26=2,"2P",IF(H26=1,"1P",IF(H26=4,"4P","")))) | (blank) |
| AD26 | IF(AC26="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE26 | IF(AF26="","",IF(OR(AD26=$AW$32,AD26=$AW$33,AD26=$AW$34),N26,O26)) | (blank) |
| AF26 | IFERROR(IF(AG26="","",VLOOKUP(AG26,$M$45:$T$2946,8,FALSE)),AF25) | (blank) |
| AG26 | IF(M26="","",M26) | (blank) |
| AS26 |  | AUTOMATIC TRANSFER SWITCH ( ATS ) |
| AT26 | S19*3 | 0 |
| AU26 | Q19*2 | 0 |
| BB26 |  | 1600AF |
| BC26 |  | SQ.D. NS |
| BD26 |  | 98000 |
| BE26 |  | 104000 |
| BF26 |  | 72" X 38" X 25" |
| BH26 |  | ACB |
| BI26 | H19*(1300)*R19 | 0 |
| BJ26 |  | 2100 |
| BK26 | 250+K19+250 | 500 |
| BL26 | L19+400+700 | 1100 |
| BM26 | 0.28*(E47+E50) | 783.6582505924214 |
| BN26 | 0.2*E47+0.15*(E48+E49+E50) | 559.7558932803009 |
| BO26 |  | 23000 |
| BP26 | (BQ21*R21*H21)+(1300*R19*H21)*G21 | 0 |
| BQ26 | IF(H26=4, "1250", "1150")*G26 | 0 |
| B27 |  | (blank) |
| C27 |  | (blank) |
| D27 |  | (blank) |
| E27 |  | (blank) |
| G27 |  | (blank) |
| H27 |  | (blank) |
| I27 |  | (blank) |
| J27 |  | (blank) |
| K27 |  | (blank) |
| L27 |  | (blank) |
| M27 |  | (blank) |
| N27 |  | (blank) |
| O27 |  | (blank) |
| P27 |  | (blank) |
| Q27 |  | (blank) |
| R27 |  | (blank) |
| S27 |  | (blank) |
| T27 | Q27*G27 | 0 |
| U27 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R27*H27,IF($B$8=$BH$21,200*R27*H27,IF($B$8=$BH$22,200*R27*H27,IF($B$8=$BH$23,240*R27*H27,IF($B$8=$BH$24,300*R27*H27,IF($B$8=$BH$25,500*R27*H27,IF($B$8=$BH$26,(BQ27*R27*H27),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R27*H27,IF($B$8=$AS$16,200*R27*H27,IF($B$8=$AS$17,240*R27*H27,IF($B$8=$AS$18,240*R27*H27,IF($B$8=$AS$19,300*R27*H27,IF($B$8=$AS$20,500*R27*H27,IF($B$8=$AS$21,500*R27*H27,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R27*H27,IF($B$8=$BB$35,200*R27*H27,IF($B$8=$BB$36,240*R27*H27,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R27*H27,IF($G$5=$AW$33,240*R27*H27,IF($G$5=$AW$34,240*R27*H27,200*R27*H27))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R27*H27,IF($G$5=$AW$33,240*R27*H27,IF($G$5=$AW$34,240*R27*H27,600/2*R27*H27))),IF($B$8=$BB$39,600/2*R27*H27,IF($B$8=$BB$40,600/2*R27*H27,0))))))))))*G27 | 0 |
| V27 | S27*G27 | 0 |
| W27 | K27*G27 | 0 |
| X27 | T27+U27+V27 | 0 |
| Z27 |  | (blank) |
| AA27 | IF(G27="","",G27) | (blank) |
| AB27 | IF(I27="","",I27) | (blank) |
| AC27 | IF(H27=3,"3P",IF(H27=2,"2P",IF(H27=1,"1P",IF(H27=4,"4P","")))) | (blank) |
| AD27 | IF(AC27="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE27 | IF(AF27="","",IF(OR(AD27=$AW$32,AD27=$AW$33,AD27=$AW$34),N27,O27)) | (blank) |
| AF27 | IFERROR(IF(AG27="","",VLOOKUP(AG27,$M$45:$T$2946,8,FALSE)),AF26) | (blank) |
| AG27 | IF(M27="","",M27) | (blank) |
| AS27 |  | MANUAL TRANSFER SWITCH ( MTS ) |
| AT27 | S19*3 | 0 |
| AU27 | Q19*2 | 0 |
| BB27 |  | 2000AF |
| BC27 |  | SQ.D. NS |
| BD27 |  | 147840 |
| BE27 |  | 154140 |
| BF27 |  | 80" X 40" X 48" |
| BJ27 | SUM(W21:W38)/2+700+J19+1000 | 1700 |
| BQ27 | IF(H27=4, "1250", "1150")*G27 | 0 |
| B28 |  | DESCRIPTION |
| C28 |  | QUANTITY |
| D28 |  | UNIT COST |
| E28 |  | AMOUNT |
| G28 |  | (blank) |
| H28 |  | (blank) |
| I28 |  | (blank) |
| J28 |  | (blank) |
| K28 |  | (blank) |
| L28 |  | (blank) |
| M28 |  | (blank) |
| N28 |  | (blank) |
| O28 |  | (blank) |
| P28 |  | (blank) |
| Q28 |  | (blank) |
| R28 |  | (blank) |
| S28 |  | (blank) |
| T28 | Q28*G28 | 0 |
| U28 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R28*H28,IF($B$8=$BH$21,200*R28*H28,IF($B$8=$BH$22,200*R28*H28,IF($B$8=$BH$23,240*R28*H28,IF($B$8=$BH$24,300*R28*H28,IF($B$8=$BH$25,500*R28*H28,IF($B$8=$BH$26,(BQ28*R28*H28),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R28*H28,IF($B$8=$AS$16,200*R28*H28,IF($B$8=$AS$17,240*R28*H28,IF($B$8=$AS$18,240*R28*H28,IF($B$8=$AS$19,300*R28*H28,IF($B$8=$AS$20,500*R28*H28,IF($B$8=$AS$21,500*R28*H28,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R28*H28,IF($B$8=$BB$35,200*R28*H28,IF($B$8=$BB$36,240*R28*H28,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R28*H28,IF($G$5=$AW$33,240*R28*H28,IF($G$5=$AW$34,240*R28*H28,200*R28*H28))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R28*H28,IF($G$5=$AW$33,240*R28*H28,IF($G$5=$AW$34,240*R28*H28,600/2*R28*H28))),IF($B$8=$BB$39,600/2*R28*H28,IF($B$8=$BB$40,600/2*R28*H28,0))))))))))*G28 | 0 |
| V28 | S28*G28 | 0 |
| W28 | K28*G28 | 0 |
| X28 | T28+U28+V28 | 0 |
| Z28 |  | (blank) |
| AA28 | IF(G28="","",G28) | (blank) |
| AB28 | IF(I28="","",I28) | (blank) |
| AC28 | IF(H28=3,"3P",IF(H28=2,"2P",IF(H28=1,"1P",IF(H28=4,"4P","")))) | (blank) |
| AD28 | IF(AC28="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE28 | IF(AF28="","",IF(OR(AD28=$AW$32,AD28=$AW$33,AD28=$AW$34),N28,O28)) | (blank) |
| AF28 | IFERROR(IF(AG28="","",VLOOKUP(AG28,$M$45:$T$2946,8,FALSE)),AF27) | (blank) |
| AG28 | IF(M28="","",M28) | (blank) |
| AS28 |  | ENCLOSED CIRCUIT BREAKER ( ECB ) |
| AT28 | S19 | 0 |
| AU28 | Q19 | 0 |
| BB28 |  | ACB |
| BQ28 | IF(H28=4, "1250", "1150")*G28 | 0 |
| B29 |  | RUBBER |
| C29 | (C12*2)+(C13*2) | 1180 |
| D29 |  | 0.2 |
| E29 | IF($J$8="",AT85,AT85*J8) | 236 |
| G29 |  | (blank) |
| H29 |  | (blank) |
| I29 |  | (blank) |
| J29 |  | (blank) |
| K29 |  | (blank) |
| L29 |  | (blank) |
| M29 |  | (blank) |
| N29 |  | (blank) |
| O29 |  | (blank) |
| P29 |  | (blank) |
| Q29 |  | (blank) |
| R29 |  | (blank) |
| S29 |  | (blank) |
| T29 | Q29*G29 | 0 |
| U29 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R29*H29,IF($B$8=$BH$21,200*R29*H29,IF($B$8=$BH$22,200*R29*H29,IF($B$8=$BH$23,240*R29*H29,IF($B$8=$BH$24,300*R29*H29,IF($B$8=$BH$25,500*R29*H29,IF($B$8=$BH$26,(BQ29*R29*H29),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R29*H29,IF($B$8=$AS$16,200*R29*H29,IF($B$8=$AS$17,240*R29*H29,IF($B$8=$AS$18,240*R29*H29,IF($B$8=$AS$19,300*R29*H29,IF($B$8=$AS$20,500*R29*H29,IF($B$8=$AS$21,500*R29*H29,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R29*H29,IF($B$8=$BB$35,200*R29*H29,IF($B$8=$BB$36,240*R29*H29,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R29*H29,IF($G$5=$AW$33,240*R29*H29,IF($G$5=$AW$34,240*R29*H29,200*R29*H29))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R29*H29,IF($G$5=$AW$33,240*R29*H29,IF($G$5=$AW$34,240*R29*H29,600/2*R29*H29))),IF($B$8=$BB$39,600/2*R29*H29,IF($B$8=$BB$40,600/2*R29*H29,0))))))))))*G29 | 0 |
| V29 | S29*G29 | 0 |
| W29 | K29*G29 | 0 |
| X29 | T29+U29+V29 | 0 |
| Z29 |  | (blank) |
| AA29 | IF(G29="","",G29) | (blank) |
| AB29 | IF(I29="","",I29) | (blank) |
| AC29 | IF(H29=3,"3P",IF(H29=2,"2P",IF(H29=1,"1P",IF(H29=4,"4P","")))) | (blank) |
| AD29 | IF(AC29="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE29 | IF(AF29="","",IF(OR(AD29=$AW$32,AD29=$AW$33,AD29=$AW$34),N29,O29)) | (blank) |
| AF29 | IFERROR(IF(AG29="","",VLOOKUP(AG29,$M$45:$T$2946,8,FALSE)),AF28) | (blank) |
| AG29 | IF(M29="","",M29) | (blank) |
| BQ29 | IF(H29=4, "1250", "1150")*G29 | 0 |
| B30 |  | PAINT(in2) |
| C30 | C24 | 771.2135999999999 |
| D30 |  | 0.8 |
| E30 | IF($J$8="",D30*C30,D30*C30*J8) | 616.97088 |
| G30 |  | (blank) |
| H30 |  | (blank) |
| I30 |  | (blank) |
| J30 |  | (blank) |
| K30 |  | (blank) |
| L30 |  | (blank) |
| M30 |  | (blank) |
| N30 |  | (blank) |
| O30 |  | (blank) |
| P30 |  | (blank) |
| Q30 |  | (blank) |
| R30 |  | (blank) |
| S30 |  | (blank) |
| T30 | Q30*G30 | 0 |
| U30 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R30*H30,IF($B$8=$BH$21,200*R30*H30,IF($B$8=$BH$22,200*R30*H30,IF($B$8=$BH$23,240*R30*H30,IF($B$8=$BH$24,300*R30*H30,IF($B$8=$BH$25,500*R30*H30,IF($B$8=$BH$26,(BQ30*R30*H30),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R30*H30,IF($B$8=$AS$16,200*R30*H30,IF($B$8=$AS$17,240*R30*H30,IF($B$8=$AS$18,240*R30*H30,IF($B$8=$AS$19,300*R30*H30,IF($B$8=$AS$20,500*R30*H30,IF($B$8=$AS$21,500*R30*H30,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R30*H30,IF($B$8=$BB$35,200*R30*H30,IF($B$8=$BB$36,240*R30*H30,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R30*H30,IF($G$5=$AW$33,240*R30*H30,IF($G$5=$AW$34,240*R30*H30,200*R30*H30))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R30*H30,IF($G$5=$AW$33,240*R30*H30,IF($G$5=$AW$34,240*R30*H30,600/2*R30*H30))),IF($B$8=$BB$39,600/2*R30*H30,IF($B$8=$BB$40,600/2*R30*H30,0))))))))))*G30 | 0 |
| V30 | S30*G30 | 0 |
| W30 | K30*G30 | 0 |
| X30 | T30+U30+V30 | 0 |
| Z30 |  | (blank) |
| AA30 | IF(G30="","",G30) | (blank) |
| AB30 | IF(I30="","",I30) | (blank) |
| AC30 | IF(H30=3,"3P",IF(H30=2,"2P",IF(H30=1,"1P",IF(H30=4,"4P","")))) | (blank) |
| AD30 | IF(AC30="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE30 | IF(AF30="","",IF(OR(AD30=$AW$32,AD30=$AW$33,AD30=$AW$34),N30,O30)) | (blank) |
| AF30 | IFERROR(IF(AG30="","",VLOOKUP(AG30,$M$45:$T$2946,8,FALSE)),AF29) | (blank) |
| AG30 | IF(M30="","",M30) | (blank) |
| BB30 |  | ATS COMPUTATIONS |
| BQ30 | IF(H30=4, "1250", "1150")*G30 | 0 |
| B31 |  | METERING |
| C31 |  | (blank) |
| D31 |  | (blank) |
| E31 | IF($D$25=$B$61,E67,) | 0 |
| G31 |  | (blank) |
| H31 |  | (blank) |
| I31 |  | (blank) |
| J31 |  | (blank) |
| K31 |  | (blank) |
| L31 |  | (blank) |
| M31 |  | (blank) |
| N31 |  | (blank) |
| O31 |  | (blank) |
| P31 |  | (blank) |
| Q31 |  | (blank) |
| R31 |  | (blank) |
| S31 |  | (blank) |
| T31 | Q31*G31 | 0 |
| U31 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R31*H31,IF($B$8=$BH$21,200*R31*H31,IF($B$8=$BH$22,200*R31*H31,IF($B$8=$BH$23,240*R31*H31,IF($B$8=$BH$24,300*R31*H31,IF($B$8=$BH$25,500*R31*H31,IF($B$8=$BH$26,(BQ31*R31*H31),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R31*H31,IF($B$8=$AS$16,200*R31*H31,IF($B$8=$AS$17,240*R31*H31,IF($B$8=$AS$18,240*R31*H31,IF($B$8=$AS$19,300*R31*H31,IF($B$8=$AS$20,500*R31*H31,IF($B$8=$AS$21,500*R31*H31,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R31*H31,IF($B$8=$BB$35,200*R31*H31,IF($B$8=$BB$36,240*R31*H31,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R31*H31,IF($G$5=$AW$33,240*R31*H31,IF($G$5=$AW$34,240*R31*H31,200*R31*H31))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R31*H31,IF($G$5=$AW$33,240*R31*H31,IF($G$5=$AW$34,240*R31*H31,600/2*R31*H31))),IF($B$8=$BB$39,600/2*R31*H31,IF($B$8=$BB$40,600/2*R31*H31,0))))))))))*G31 | 0 |
| V31 | S31*G31 | 0 |
| W31 | K31*G31 | 0 |
| X31 | T31+U31+V31 | 0 |
| Z31 |  | (blank) |
| AA31 | IF(G31="","",G31) | (blank) |
| AB31 | IF(I31="","",I31) | (blank) |
| AC31 | IF(H31=3,"3P",IF(H31=2,"2P",IF(H31=1,"1P",IF(H31=4,"4P","")))) | (blank) |
| AD31 | IF(AC31="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE31 | IF(AF31="","",IF(OR(AD31=$AW$32,AD31=$AW$33,AD31=$AW$34),N31,O31)) | (blank) |
| AF31 | IFERROR(IF(AG31="","",VLOOKUP(AG31,$M$45:$T$2946,8,FALSE)),AF30) | (blank) |
| AG31 | IF(M31="","",M31) | (blank) |
| BQ31 | IF(H31=4, "1250", "1150")*G31 | 0 |
| B32 |  | GROUND BUSBAR |
| C32 | IF($B$5=$AS$25,401,IF($B$5=$AS$26,$C$13,401)) | 401 |
| D32 | 0.5*R19 | 0 |
| E32 | D32*C32*J8 | 0 |
| G32 |  | (blank) |
| H32 |  | (blank) |
| I32 |  | (blank) |
| J32 |  | (blank) |
| K32 |  | (blank) |
| L32 |  | (blank) |
| M32 |  | (blank) |
| N32 |  | (blank) |
| O32 |  | (blank) |
| P32 |  | (blank) |
| Q32 |  | (blank) |
| R32 |  | (blank) |
| S32 |  | (blank) |
| T32 | Q32*G32 | 0 |
| U32 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R32*H32,IF($B$8=$BH$21,200*R32*H32,IF($B$8=$BH$22,200*R32*H32,IF($B$8=$BH$23,240*R32*H32,IF($B$8=$BH$24,300*R32*H32,IF($B$8=$BH$25,500*R32*H32,IF($B$8=$BH$26,(BQ32*R32*H32),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R32*H32,IF($B$8=$AS$16,200*R32*H32,IF($B$8=$AS$17,240*R32*H32,IF($B$8=$AS$18,240*R32*H32,IF($B$8=$AS$19,300*R32*H32,IF($B$8=$AS$20,500*R32*H32,IF($B$8=$AS$21,500*R32*H32,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R32*H32,IF($B$8=$BB$35,200*R32*H32,IF($B$8=$BB$36,240*R32*H32,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R32*H32,IF($G$5=$AW$33,240*R32*H32,IF($G$5=$AW$34,240*R32*H32,200*R32*H32))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R32*H32,IF($G$5=$AW$33,240*R32*H32,IF($G$5=$AW$34,240*R32*H32,600/2*R32*H32))),IF($B$8=$BB$39,600/2*R32*H32,IF($B$8=$BB$40,600/2*R32*H32,0))))))))))*G32 | 0 |
| V32 | S32*G32 | 0 |
| W32 | K32*G32 | 0 |
| X32 | T32+U32+V32 | 0 |
| Z32 |  | (blank) |
| AA32 | IF(G32="","",G32) | (blank) |
| AB32 | IF(I32="","",I32) | (blank) |
| AC32 | IF(H32=3,"3P",IF(H32=2,"2P",IF(H32=1,"1P",IF(H32=4,"4P","")))) | (blank) |
| AD32 | IF(AC32="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE32 | IF(AF32="","",IF(OR(AD32=$AW$32,AD32=$AW$33,AD32=$AW$34),N32,O32)) | (blank) |
| AF32 | IFERROR(IF(AG32="","",VLOOKUP(AG32,$M$45:$T$2946,8,FALSE)),AF31) | (blank) |
| AG32 | IF(M32="","",M32) | (blank) |
| AW32 |  | 220V |
| AX32 |  | ENCLOSURE AND BUSBAR |
| BQ32 | IF(H32=4, "1250", "1150")*G32 | 0 |
| B33 |  | NEUTRAL BUSBAR |
| C33 | IF($B$5=$AS$27,IF($B$8=$BH$26,$BJ$27,C12),IF($B$5=$AS$28,C12/6,C12)) | 350 |
| D33 | R19 | 0 |
| E33 | D33*C33*J8 | 0 |
| G33 |  | (blank) |
| H33 |  | (blank) |
| I33 |  | (blank) |
| J33 |  | (blank) |
| K33 |  | (blank) |
| L33 |  | (blank) |
| M33 |  | (blank) |
| N33 |  | (blank) |
| O33 |  | (blank) |
| P33 |  | (blank) |
| Q33 |  | (blank) |
| R33 |  | (blank) |
| S33 |  | (blank) |
| T33 | Q33*G33 | 0 |
| U33 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R33*H33,IF($B$8=$BH$21,200*R33*H33,IF($B$8=$BH$22,200*R33*H33,IF($B$8=$BH$23,240*R33*H33,IF($B$8=$BH$24,300*R33*H33,IF($B$8=$BH$25,500*R33*H33,IF($B$8=$BH$26,(BQ33*R33*H33),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R33*H33,IF($B$8=$AS$16,200*R33*H33,IF($B$8=$AS$17,240*R33*H33,IF($B$8=$AS$18,240*R33*H33,IF($B$8=$AS$19,300*R33*H33,IF($B$8=$AS$20,500*R33*H33,IF($B$8=$AS$21,500*R33*H33,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R33*H33,IF($B$8=$BB$35,200*R33*H33,IF($B$8=$BB$36,240*R33*H33,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R33*H33,IF($G$5=$AW$33,240*R33*H33,IF($G$5=$AW$34,240*R33*H33,200*R33*H33))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R33*H33,IF($G$5=$AW$33,240*R33*H33,IF($G$5=$AW$34,240*R33*H33,600/2*R33*H33))),IF($B$8=$BB$39,600/2*R33*H33,IF($B$8=$BB$40,600/2*R33*H33,0))))))))))*G33 | 0 |
| V33 | S33*G33 | 0 |
| W33 | K33*G33 | 0 |
| X33 | T33+U33+V33 | 0 |
| Z33 |  | (blank) |
| AA33 | IF(G33="","",G33) | (blank) |
| AB33 | IF(I33="","",I33) | (blank) |
| AC33 | IF(H33=3,"3P",IF(H33=2,"2P",IF(H33=1,"1P",IF(H33=4,"4P","")))) | (blank) |
| AD33 | IF(AC33="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE33 | IF(AF33="","",IF(OR(AD33=$AW$32,AD33=$AW$33,AD33=$AW$34),N33,O33)) | (blank) |
| AF33 | IFERROR(IF(AG33="","",VLOOKUP(AG33,$M$45:$T$2946,8,FALSE)),AF32) | (blank) |
| AG33 | IF(M33="","",M33) | (blank) |
| AW33 |  | 230V |
| AX33 |  | ENCLOSURE, BUSBAR AND LUGS |
| BB33 |  | RATING |
| BC33 |  | CAT. # |
| BD33 |  | PRICE 220V |
| BE33 |  | PRICE 480V |
| BF33 |  | ENCLOSURE SIZE |
| BG33 |  | MAIN BUSBAR |
| BH33 |  | H |
| BI33 |  | W |
| BJ33 |  | D |
| BK33 |  | COST OF LABOR |
| BL33 |  | MARK UP230V |
| BM33 |  | MARK UP400V |
| BN33 |  | BUSBAR 230V |
| BO33 |  | BUSBAR 400V |
| BQ33 | IF(H33=4, "1250", "1150")*G33 | 0 |
| B34 |  | Common Busbar |
| C34 | IF(J8=1,0,((1000*J8)-1000)) | 0 |
| D34 | R19*H19 | 0 |
| E34 | D34*C34 | 0 |
| G34 |  | (blank) |
| H34 |  | (blank) |
| I34 |  | (blank) |
| J34 |  | (blank) |
| K34 |  | (blank) |
| L34 |  | (blank) |
| M34 |  | (blank) |
| N34 |  | (blank) |
| O34 |  | (blank) |
| P34 |  | (blank) |
| Q34 |  | (blank) |
| R34 |  | (blank) |
| S34 |  | (blank) |
| T34 | Q34*G34 | 0 |
| U34 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R34*H34,IF($B$8=$BH$21,200*R34*H34,IF($B$8=$BH$22,200*R34*H34,IF($B$8=$BH$23,240*R34*H34,IF($B$8=$BH$24,300*R34*H34,IF($B$8=$BH$25,500*R34*H34,IF($B$8=$BH$26,(BQ34*R34*H34),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R34*H34,IF($B$8=$AS$16,200*R34*H34,IF($B$8=$AS$17,240*R34*H34,IF($B$8=$AS$18,240*R34*H34,IF($B$8=$AS$19,300*R34*H34,IF($B$8=$AS$20,500*R34*H34,IF($B$8=$AS$21,500*R34*H34,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R34*H34,IF($B$8=$BB$35,200*R34*H34,IF($B$8=$BB$36,240*R34*H34,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R34*H34,IF($G$5=$AW$33,240*R34*H34,IF($G$5=$AW$34,240*R34*H34,200*R34*H34))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R34*H34,IF($G$5=$AW$33,240*R34*H34,IF($G$5=$AW$34,240*R34*H34,600/2*R34*H34))),IF($B$8=$BB$39,600/2*R34*H34,IF($B$8=$BB$40,600/2*R34*H34,0))))))))))*G34 | 0 |
| V34 | S34*G34 | 0 |
| W34 | K34*G34 | 0 |
| X34 | T34+U34+V34 | 0 |
| Z34 |  | (blank) |
| AA34 | IF(G34="","",G34) | (blank) |
| AB34 | IF(I34="","",I34) | (blank) |
| AC34 | IF(H34=3,"3P",IF(H34=2,"2P",IF(H34=1,"1P",IF(H34=4,"4P","")))) | (blank) |
| AD34 | IF(AC34="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE34 | IF(AF34="","",IF(OR(AD34=$AW$32,AD34=$AW$33,AD34=$AW$34),N34,O34)) | (blank) |
| AF34 | IFERROR(IF(AG34="","",VLOOKUP(AG34,$M$45:$T$2946,8,FALSE)),AF33) | (blank) |
| AG34 | IF(M34="","",M34) | (blank) |
| AW34 |  | 240V |
| AX34 |  | BREAKER, BUSBAR & LUGS |
| BB34 |  | 20A-100A |
| BC34 |  | EZD |
| BD34 |  | 35000 |
| BE34 |  | 30000 |
| BF34 |  | 23" X 20" X 12" |
| BG34 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BH34 | SUM(W21:W38)/2+290 | 290 |
| BI34 |  | 510 |
| BJ34 |  | 310 |
| BK34 | 0.4*(E47+E46) | 1119.5117865606019 |
| BL34 | 0.2*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BM34 | 0.2*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BN34 | 150*R21*H21*G21 | 0 |
| BO34 | 150*R21*H21*G21 | 0 |
| BQ34 | IF(H34=4, "1250", "1150")*G34 | 0 |
| B35 |  | Extended Busbar |
| C35 |  | 1500 |
| D35 | R19 | 0 |
| E35 | IF(OR($B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),D35*C35,0)*J8 | 0 |
| G35 |  | (blank) |
| H35 |  | (blank) |
| I35 |  | (blank) |
| J35 |  | (blank) |
| K35 |  | (blank) |
| L35 |  | (blank) |
| M35 |  | (blank) |
| N35 |  | (blank) |
| O35 |  | (blank) |
| P35 |  | (blank) |
| Q35 |  | (blank) |
| R35 |  | (blank) |
| S35 |  | (blank) |
| T35 | Q35*G35 | 0 |
| U35 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R35*H35,IF($B$8=$BH$21,200*R35*H35,IF($B$8=$BH$22,200*R35*H35,IF($B$8=$BH$23,240*R35*H35,IF($B$8=$BH$24,300*R35*H35,IF($B$8=$BH$25,500*R35*H35,IF($B$8=$BH$26,(BQ35*R35*H35),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R35*H35,IF($B$8=$AS$16,200*R35*H35,IF($B$8=$AS$17,240*R35*H35,IF($B$8=$AS$18,240*R35*H35,IF($B$8=$AS$19,300*R35*H35,IF($B$8=$AS$20,500*R35*H35,IF($B$8=$AS$21,500*R35*H35,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R35*H35,IF($B$8=$BB$35,200*R35*H35,IF($B$8=$BB$36,240*R35*H35,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R35*H35,IF($G$5=$AW$33,240*R35*H35,IF($G$5=$AW$34,240*R35*H35,200*R35*H35))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R35*H35,IF($G$5=$AW$33,240*R35*H35,IF($G$5=$AW$34,240*R35*H35,600/2*R35*H35))),IF($B$8=$BB$39,600/2*R35*H35,IF($B$8=$BB$40,600/2*R35*H35,0))))))))))*G35 | 0 |
| V35 | S35*G35 | 0 |
| W35 | K35*G35 | 0 |
| X35 | T35+U35+V35 | 0 |
| Z35 |  | (blank) |
| AA35 | IF(G35="","",G35) | (blank) |
| AB35 | IF(I35="","",I35) | (blank) |
| AC35 | IF(H35=3,"3P",IF(H35=2,"2P",IF(H35=1,"1P",IF(H35=4,"4P","")))) | (blank) |
| AD35 | IF(AC35="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE35 | IF(AF35="","",IF(OR(AD35=$AW$32,AD35=$AW$33,AD35=$AW$34),N35,O35)) | (blank) |
| AF35 | IFERROR(IF(AG35="","",VLOOKUP(AG35,$M$45:$T$2946,8,FALSE)),AF34) | (blank) |
| AG35 | IF(M35="","",M35) | (blank) |
| AW35 |  | 380V |
| BB35 |  | 125A-250A |
| BC35 |  | EZD, FEV |
| BD35 |  | 35000 |
| BE35 |  | 30000 |
| BF35 |  | 23" X 20" X 12" |
| BG35 | H19*(500+SUM(W21:W38)/2)*R19 | 0 |
| BH35 | SUM(W21:W38)/2+820 | 820 |
| BI35 |  | 590 |
| BJ35 |  | 360 |
| BK35 | 0.4*(E47+E46) | 1119.5117865606019 |
| BL35 | 0.15*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BM35 | 0.2*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BN35 | 200*R21*H21*G21 | 0 |
| BO35 | 200*R21*H21*G21 | 0 |
| BQ35 | IF(H35=4, "1250", "1150")*G35 | 0 |
| B36 |  | Mechanical Interlock |
| C36 |  | 1 |
| D36 | IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BO$26,8,FALSE),0) | 0 |
| E36 | IF($B$5=$AS$27,D36*C36,0) | 0 |
| G36 |  | (blank) |
| H36 |  | (blank) |
| I36 |  | (blank) |
| J36 |  | (blank) |
| K36 |  | (blank) |
| L36 |  | (blank) |
| M36 |  | (blank) |
| N36 |  | (blank) |
| O36 |  | (blank) |
| P36 |  | (blank) |
| Q36 |  | (blank) |
| R36 |  | (blank) |
| S36 |  | (blank) |
| T36 | Q36*G36 | 0 |
| U36 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R36*H36,IF($B$8=$BH$21,200*R36*H36,IF($B$8=$BH$22,200*R36*H36,IF($B$8=$BH$23,240*R36*H36,IF($B$8=$BH$24,300*R36*H36,IF($B$8=$BH$25,500*R36*H36,IF($B$8=$BH$26,(BQ36*R36*H36),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R36*H36,IF($B$8=$AS$16,200*R36*H36,IF($B$8=$AS$17,240*R36*H36,IF($B$8=$AS$18,240*R36*H36,IF($B$8=$AS$19,300*R36*H36,IF($B$8=$AS$20,500*R36*H36,IF($B$8=$AS$21,500*R36*H36,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R36*H36,IF($B$8=$BB$35,200*R36*H36,IF($B$8=$BB$36,240*R36*H36,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R36*H36,IF($G$5=$AW$33,240*R36*H36,IF($G$5=$AW$34,240*R36*H36,200*R36*H36))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R36*H36,IF($G$5=$AW$33,240*R36*H36,IF($G$5=$AW$34,240*R36*H36,600/2*R36*H36))),IF($B$8=$BB$39,600/2*R36*H36,IF($B$8=$BB$40,600/2*R36*H36,0))))))))))*G36 | 0 |
| V36 | S36*G36 | 0 |
| W36 | K36*G36 | 0 |
| X36 | T36+U36+V36 | 0 |
| Z36 |  | (blank) |
| AA36 | IF(G36="","",G36) | (blank) |
| AB36 | IF(I36="","",I36) | (blank) |
| AC36 | IF(H36=3,"3P",IF(H36=2,"2P",IF(H36=1,"1P",IF(H36=4,"4P","")))) | (blank) |
| AD36 | IF(AC36="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE36 | IF(AF36="","",IF(OR(AD36=$AW$32,AD36=$AW$33,AD36=$AW$34),N36,O36)) | (blank) |
| AF36 | IFERROR(IF(AG36="","",VLOOKUP(AG36,$M$45:$T$2946,8,FALSE)),AF35) | (blank) |
| AG36 | IF(M36="","",M36) | (blank) |
| AW36 |  | 400V |
| BB36 |  | 300A-400A |
| BC36 |  | NBD, THJK |
| BD36 |  | 45000 |
| BE36 |  | 40000 |
| BF36 |  | 38" X 28" X 15" |
| BG36 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BH36 | SUM(W21:W38)/2+970 | 970 |
| BI36 |  | 710 |
| BJ36 |  | 380 |
| BK36 | 0.4*(E47+E46) | 1119.5117865606019 |
| BL36 | 0.2*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BM36 | 0.2*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BN36 | 240*R21*H21*G21 | 0 |
| BO36 | 240*R21*H21*G21 | 0 |
| BQ36 | IF(H36=4, "1250", "1150")*G36 | 0 |
| B37 |  | Pilot Light |
| C37 |  | 2 |
| D37 |  | 200 |
| E37 | IF($B$5=$AS$27,D37*C37,0) | 0 |
| G37 |  | (blank) |
| H37 |  | (blank) |
| I37 |  | (blank) |
| J37 |  | (blank) |
| K37 |  | (blank) |
| L37 |  | (blank) |
| M37 |  | (blank) |
| N37 |  | (blank) |
| O37 |  | (blank) |
| P37 |  | (blank) |
| Q37 |  | (blank) |
| R37 |  | (blank) |
| S37 |  | (blank) |
| T37 | Q37*G37 | 0 |
| U37 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R37*H37,IF($B$8=$BH$21,200*R37*H37,IF($B$8=$BH$22,200*R37*H37,IF($B$8=$BH$23,240*R37*H37,IF($B$8=$BH$24,300*R37*H37,IF($B$8=$BH$25,500*R37*H37,IF($B$8=$BH$26,(BQ37*R37*H37),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R37*H37,IF($B$8=$AS$16,200*R37*H37,IF($B$8=$AS$17,240*R37*H37,IF($B$8=$AS$18,240*R37*H37,IF($B$8=$AS$19,300*R37*H37,IF($B$8=$AS$20,500*R37*H37,IF($B$8=$AS$21,500*R37*H37,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R37*H37,IF($B$8=$BB$35,200*R37*H37,IF($B$8=$BB$36,240*R37*H37,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R37*H37,IF($G$5=$AW$33,240*R37*H37,IF($G$5=$AW$34,240*R37*H37,200*R37*H37))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R37*H37,IF($G$5=$AW$33,240*R37*H37,IF($G$5=$AW$34,240*R37*H37,600/2*R37*H37))),IF($B$8=$BB$39,600/2*R37*H37,IF($B$8=$BB$40,600/2*R37*H37,0))))))))))*G37 | 0 |
| V37 | S37*G37 | 0 |
| W37 | K37*G37 | 0 |
| X37 | T37+U37+V37 | 0 |
| Z37 |  | (blank) |
| AA37 | IF(G37="","",G37) | (blank) |
| AB37 | IF(I37="","",I37) | (blank) |
| AC37 | IF(H37=3,"3P",IF(H37=2,"2P",IF(H37=1,"1P",IF(H37=4,"4P","")))) | (blank) |
| AD37 | IF(AC37="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE37 | IF(AF37="","",IF(OR(AD37=$AW$32,AD37=$AW$33,AD37=$AW$34),N37,O37)) | (blank) |
| AF37 | IFERROR(IF(AG37="","",VLOOKUP(AG37,$M$45:$T$2946,8,FALSE)),AF36) | (blank) |
| AG37 | IF(M37="","",M37) | (blank) |
| AW37 |  | 415V |
| BB37 |  | 500A-600A |
| BC37 |  | NBD, THJK |
| BD37 |  | 50000 |
| BE37 |  | 45000 |
| BF37 |  | 38" X 28" X 15" |
| BG37 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BH37 | SUM(W21:W38)/2+970 | 970 |
| BI37 |  | 710 |
| BJ37 |  | 380 |
| BK37 | 0.4*(E47+E46) | 1119.5117865606019 |
| BL37 | 0.2*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BM37 | 0.15*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BN37 | 240*R21*H21*G21 | 0 |
| BO37 | 200*R21*H21*G21 | 0 |
| BQ37 | IF(H37=4, "1250", "1150")*G37 | 0 |
| B38 |  | Cutting(pts) |
| C38 | IF(OR($B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26),50,IF($B$5=$AS$26,50,10)) | 10 |
| D38 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),5,20) | 20 |
| E38 | IF($J$8="",D38*C38,D38*C38*$J$8) | 200 |
| G38 |  | (blank) |
| H38 |  | (blank) |
| I38 |  | (blank) |
| J38 |  | (blank) |
| K38 |  | (blank) |
| L38 |  | (blank) |
| M38 |  | (blank) |
| N38 |  | (blank) |
| O38 |  | (blank) |
| P38 |  | (blank) |
| Q38 |  | (blank) |
| R38 |  | (blank) |
| S38 |  | (blank) |
| T38 | Q38*G38 | 0 |
| U38 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R38*H38,IF($B$8=$BH$21,200*R38*H38,IF($B$8=$BH$22,200*R38*H38,IF($B$8=$BH$23,240*R38*H38,IF($B$8=$BH$24,300*R38*H38,IF($B$8=$BH$25,500*R38*H38,IF($B$8=$BH$26,(BQ38*R38*H38),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R38*H38,IF($B$8=$AS$16,200*R38*H38,IF($B$8=$AS$17,240*R38*H38,IF($B$8=$AS$18,240*R38*H38,IF($B$8=$AS$19,300*R38*H38,IF($B$8=$AS$20,500*R38*H38,IF($B$8=$AS$21,500*R38*H38,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R38*H38,IF($B$8=$BB$35,200*R38*H38,IF($B$8=$BB$36,240*R38*H38,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R38*H38,IF($G$5=$AW$33,240*R38*H38,IF($G$5=$AW$34,240*R38*H38,200*R38*H38))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R38*H38,IF($G$5=$AW$33,240*R38*H38,IF($G$5=$AW$34,240*R38*H38,600/2*R38*H38))),IF($B$8=$BB$39,600/2*R38*H38,IF($B$8=$BB$40,600/2*R38*H38,0))))))))))*G38 | 0 |
| V38 | S38*G38 | 0 |
| W38 | K38*G38 | 0 |
| X38 | T38+U38+V38 | 0 |
| Z38 |  | (blank) |
| AA38 | IF(G38="","",G38) | (blank) |
| AB38 | IF(I38="","",I38) | (blank) |
| AC38 | IF(H38=3,"3P",IF(H38=2,"2P",IF(H38=1,"1P",IF(H38=4,"4P","")))) | (blank) |
| AD38 | IF(AC38="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE38 | IF(AF38="","",IF(OR(AD38=$AW$32,AD38=$AW$33,AD38=$AW$34),N38,O38)) | (blank) |
| AF38 | IFERROR(IF(AG38="","",VLOOKUP(AG38,$M$45:$T$2946,8,FALSE)),AF37) | (blank) |
| AG38 | IF(M38="","",M38) | (blank) |
| AQ38 |  | Price/3M |
| AR38 |  | BUS PLY |
| AS38 |  | Price/6M |
| AT38 |  | CB Size(Amps) |
| AU38 |  | Supplier |
| AW38 |  | 440V |
| BB38 |  | 800A |
| BC38 |  | MAL, NS, THKMA |
| BD38 |  | 51000 |
| BE38 |  | 46000 |
| BF38 |  | 62" X 38" X 18" |
| BG38 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BH38 | SUM(W21:W38)/2+1580 | 1580 |
| BI38 |  | 970 |
| BJ38 |  | 800 |
| BK38 | 0.28*(E47+E46) | 783.6582505924214 |
| BL38 | 0.15*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BM38 | 0.2*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BN38 | 240*R21*H21*G21 | 0 |
| BO38 | 600/2*R21*H21*G21 | 0 |
| BQ38 | IF(H38=4, "1250", "1150")*G38 | 0 |
| B39 |  | Bending(pts) |
| C39 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),10,IF($B$8=BB41,(40*4)*J8,IF(OR($B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26),50,IF($B$5=$AS$26,50,21)))) | 21 |
| D39 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),5,20) | 20 |
| E39 | IF($J$8="",D39*C39,D39*C39*$J$8) | 420 |
| AQ39 |  | 845 |
| AR39 |  | 1 |
| AS39 |  | 1690 |
| AT39 |  | 15, 20, 30 |
| AU39 |  | local |
| AW39 |  | 460V |
| BB39 |  | 1000A-1600A |
| BC39 |  | MAL, NS, THKMA |
| BD39 |  | 53000 |
| BE39 |  | 48000 |
| BF39 |  | 72" X 38" X 25" |
| BG39 | H19*(1000+SUM(W21:W38)/2)*R19 | 0 |
| BH39 | SUM(W21:W38)/2+1830 | 1830 |
| BI39 |  | 970 |
| BJ39 |  | 1000 |
| BK39 | 0.28*(E47+E46) | 783.6582505924214 |
| BL39 | 0.15*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BM39 | 0.2*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BN39 | 600/2*R21*H21*G21 | 0 |
| BO39 | 600/2*R21*H21*G21 | 0 |
| B40 |  | Others (Cage Nut & Screw) |
| C40 |  | 4 |
| D40 |  | 15 |
| E40 | IF($J$8="",D40*C40,D40*C40*$J$8) | 60 |
| AQ40 |  | 845 |
| AR40 |  | 1 |
| AS40 |  | 1690 |
| AT40 |  | 15, 20, 31 |
| AU40 |  | local |
| AW40 |  | 480V |
| BB40 |  | 2000A-3200A |
| BC40 |  | SQ.D. NS |
| BD40 | 9725+110000 | 119725 |
| BE40 | 4725+116000 | 120725 |
| BF40 |  | 80" X 40" X 48" |
| BG40 | H19*(1200+SUM(W21:W38)/2)*R19 | 0 |
| BH40 | SUM(W21:W38)/2+2100 | 2100 |
| BI40 |  | 1000 |
| BJ40 |  | 1200 |
| BK40 | 0.28*(E47+E46) | 783.6582505924214 |
| BL40 | 0.15*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BM40 | 0.2*E46+0.15*(E48+E49+E47) | 419.8169199602257 |
| BN40 | IF($G$21="1",((500*R21*H21)+(1200*R19*H21)*1),(500*R21*H21)+(1200*R19*H21)*1)+(600/2*R21*H21*(G21-1)) | 0 |
| BO40 | IF($G$21="1",((500*R21*H21)+(1200*R19*H21)*1),(500*R21*H21)+(1200*R19*H21)*1)+(600/2*R21*H21*(G21-1)) | 0 |
| B41 |  | Door Handle |
| C41 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),2,2)*J8 | 2 |
| D41 | IF(OR($B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58,),400,200) | 200 |
| E41 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,D41*C41) | 400 |
| AQ41 |  | 845 |
| AR41 |  | 1 |
| AS41 |  | 1690 |
| AT41 |  | 15, 20, 32 |
| AU41 |  | local |
| AW41 |  | 600V |
| B42 |  | Nameplate |
| C42 |  | 1 |
| D42 |  | 150 |
| E42 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,IF($J$8="",D42*C42,D42*C42*$J$8)) | 150 |
| AQ42 |  | 845 |
| AR42 |  | 1 |
| AS42 |  | 1690 |
| AT42 |  | 15,20,30,40 |
| AU42 |  | local |
| B43 |  | hinges |
| C43 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),8,4)*J8 | 4 |
| D43 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),200,80) | 80 |
| E43 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,IF($J$8="",D43*C43,D43*C43*$J$8)) | 320 |
| AQ43 |  | 845 |
| AR43 |  | 1 |
| AS43 |  | 1690 |
| AT43 |  | 15,20,30,40 |
| AU43 |  | local |
| B44 |  | contingencies (mtls) |
| C44 |  | 1 |
| D44 | 0.2*E26 | 79.16171728030099 |
| E44 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),D44*C44,0)*J8 | 0 |
| AQ44 |  | 845 |
| AR44 |  | 1 |
| AS44 |  | 1690 |
| AT44 |  | 15,20,30,40 |
| AU44 |  | korea |
| B45 |  | SUB TOTAL |
| C45 |  | (blank) |
| D45 |  | (blank) |
| E45 | SUM(E29:E44) | 2402.97088 |
| AQ45 |  | 1125 |
| AR45 |  | 1 |
| AS45 |  | 2250 |
| AT45 |  | 50 |
| AU45 |  | korea |
| B46 |  | METALCLAD FRAME |
| C46 |  | (blank) |
| D46 |  | (blank) |
| E46 | IF($B$5=$AS$26,IF($G$5=$AW$32,VLOOKUP($B$8,$BB$34:$BF$41,3,FALSE),IF($G$5=$AW$33,VLOOKUP($B$8,$BB$34:$BF$41,3,FALSE),IF($G$5=$AW$34,VLOOKUP($B$8,$BB$34:$BF$41,3,FALSE),VLOOKUP($B$8,$BB$34:$BF$41,4,FALSE)))),0) | 0 |
| AQ46 |  | 1932.5 |
| AR46 |  | 1 |
| AS46 |  | 4220 |
| AT46 |  | 60, 70, 75 |
| AU46 |  | korea |
| BB46 |  | CURRET TRANSFORMER |
| BC46 |  | PRICE |
| BE46 |  | ECB COMPUTATIONS |
| B47 |  | ENCLOSURE |
| C47 |  | (blank) |
| D47 |  | (blank) |
| E47 | IF($G$2=$AX$34,0,E45+E26) | 2798.7794664015046 |
| AQ47 |  | 2805 |
| AR47 |  | 1 |
| AS47 |  | 5610 |
| AT47 |  | 100 |
| AU47 |  | korea |
| BB47 |  | CT 10/5A |
| BC47 |  | 560 |
| B48 |  | CIRCUIT BREAKER |
| C48 |  | (blank) |
| D48 |  | (blank) |
| E48 | IF(OR($G$2=$AX$32,$G$2=$AX$33),$T$39*0.01,T39) | 0 |
| AQ48 |  | 3365 |
| AR48 |  | 1 |
| AS48 |  | 6730 |
| AT48 |  | 125 |
| AU48 |  | korea |
| BB48 |  | CT 15/5A |
| BC48 |  | 560 |
| B49 |  | LUGS |
| C49 |  | (blank) |
| D49 |  | (blank) |
| E49 | IF($G$2=$AX$32,0,IF($B$5=$AS$28,V39*2,V39)) | 0 |
| AQ49 |  | 3400 |
| AR49 |  | 1 |
| AS49 |  | 7400 |
| AT49 |  | 150 |
| AU49 |  | korea |
| BB49 |  | CT 20/5A |
| BC49 |  | 560 |
| BE49 |  | RATING |
| BF49 |  | MAIN BUSBAR |
| BG49 |  | H |
| BH49 |  | W |
| BI49 |  | D |
| BJ49 |  | COST OF LABOR |
| BK49 |  | MARK UP |
| B50 |  | BUSBAR |
| C50 |  | (blank) |
| D50 |  | (blank) |
| E50 | IF($B$5=$AS$28,0,U39) | 0 |
| AQ50 |  | 3892.5 |
| AR50 |  | 1 |
| AS50 |  | 8440 |
| AT50 |  | 175 |
| AU50 |  | korea |
| BB50 |  | CT 25/5A |
| BC50 |  | 560 |
| BE50 |  | 20A-100A SWING TYPE |
| BF50 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG50 | 100+J19+120 | 220 |
| BH50 | 90*2+K19 | 180 |
| BI50 | L19+50+40 | 90 |
| BJ50 | 0.4*(E50+E47) | 1119.5117865606019 |
| BK50 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| B51 |  | ACCESSORIES |
| C51 |  | (blank) |
| D51 |  | (blank) |
| E51 | (E106+E72)*1.15 | 0 |
| AQ51 |  | 5995 |
| AR51 |  | 1 |
| AS51 |  | 11990 |
| AT51 |  | 200, 225 |
| AU51 |  | korea |
| BB51 |  | CT 30/5A |
| BC51 |  | 560 |
| BE51 |  | 20A-100A HINGED TYPE |
| BF51 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG51 | 100+J19+120 | 220 |
| BH51 | 90*2+K19 | 180 |
| BI51 | L19+50+40 | 90 |
| BJ51 | 0.4*(E50+E47) | 1119.5117865606019 |
| BK51 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| B52 |  | COST COMPUTATION: |
| C52 |  | (blank) |
| D52 |  | (blank) |
| E52 |  | (blank) |
| AQ52 |  | 5795 |
| AR52 |  | 1 |
| AS52 |  | 11590 |
| AT52 |  | 300 |
| AU52 |  | korea |
| BB52 |  | CT 50/5A |
| BC52 |  | 560 |
| BE52 |  | 125A-250A SWING TYPE |
| BF52 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG52 | 150+J19+150 | 300 |
| BH52 | 120*2+K19 | 240 |
| BI52 | L19+40+55 | 95 |
| BJ52 | 0.4*(E50+E47) | 1119.5117865606019 |
| BK52 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| B53 |  | GRAND TOTAL |
| C53 |  | (blank) |
| D53 |  | (blank) |
| E53 | E47+E48+E49+E50+E46+E51 | 2798.7794664015046 |
| AQ53 |  | 7725 |
| AR53 |  | 1 |
| AS53 |  | 15450 |
| AT53 |  | 350 |
| AU53 |  | korea |
| BB53 |  | CT 75/5A |
| BC53 |  | 560 |
| BE53 |  | 300A-400A |
| BF53 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG53 | 300*2+J19 | 600 |
| BH53 | 220*2+K19 | 440 |
| BI53 | L19+30+55+20 | 105 |
| BJ53 | 0.4*(E50+E47) | 1119.5117865606019 |
| BK53 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| B54 |  | Cost of labor |
| C54 |  | (blank) |
| D54 |  | (blank) |
| E54 | IF($B$5=$AS$26,VLOOKUP($B$8,$BB$34:$BM$41,10,FALSE),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BN$26,6,FALSE),IF($B$5=$AS$25,VLOOKUP($B$8,$AS$15:$AY$21,7,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,6,FALSE))))) | 1119.5117865606019 |
| AQ54 |  | 7725 |
| AR54 |  | 1 |
| AS54 |  | 15450 |
| AT54 |  | 350 |
| AU54 |  | korea |
| BB54 |  | CT 100/5A |
| BC54 |  | 560 |
| BE54 |  | 500A-630A |
| BF54 | H19*(150+SUM(W21:W38)/2)*R19 | 0 |
| BG54 | 350*2+J19 | 700 |
| BH54 | 250*2+K19 | 500 |
| BI54 | L19+50+55+20 | 125 |
| BJ54 | 0.4*(E50+E47) | 1119.5117865606019 |
| BK54 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| B55 |  | MARK UP |
| C55 |  | (blank) |
| D55 |  | (blank) |
| E55 | IF($B$5=$AS$26,IF(OR($G$5=$AW$32,$G$5=$AW$33,$G$5=$AW$34),VLOOKUP($B$8,$BB$34:$BM$41,11,FALSE),VLOOKUP($B$8,$BB$34:$BM$41,12,FALSE)),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BN$26,7,FALSE),IF($B$5=$AS$25,VLOOKUP($B$8,$AS$15:$AZ$21,8,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,7,FALSE))))) | 419.8169199602257 |
| AQ55 |  | 8690 |
| AR55 |  | 1 |
| AS55 |  | 17380 |
| AT55 |  | 400 |
| AU55 |  | korea |
| BB55 |  | CT 150/5A |
| BC55 |  | 560 |
| BE55 |  | 800A-1600A |
| BF55 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG55 | 500*2+J19 | 1000 |
| BH55 | 300+J21*2+K19+300 | 600 |
| BI55 | L19+60+150 | 210 |
| BJ55 | 0.28*(E50+E47) | 783.6582505924214 |
| BK55 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| B56 |  | TOTAL (A1) |
| C56 |  | (blank) |
| D56 |  | (blank) |
| E56 | SUM(E53:E55) | 4338.1081729223315 |
| AQ56 |  | 12072.5 |
| AR56 |  | 1 |
| AS56 |  | 14,485/9,660 |
| AT56 |  | 500, 600 |
| AU56 |  | korea |
| BB56 |  | CT 200/5A |
| BC56 |  | 560 |
| BE56 |  | 800A-1600A FREE STANDING |
| BF56 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG56 | 800*2+J19 | 1600 |
| BH56 | 300+J21*2+K19+300 | 600 |
| BI56 | L19+100+600 | 700 |
| BJ56 | 0.28*(E50+E47) | 783.6582505924214 |
| BK56 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| B57 |  | Commission 5% + 1% |
| C57 |  | (blank) |
| D57 |  | (blank) |
| E57 | E58-E56 | 1446.0360576407775 |
| AQ57 |  | 15455 |
| AR57 |  | 1 |
| AS57 |  | 30910 |
| AT57 |  | 700 |
| AU57 |  | korea |
| BB57 |  | CT 250/5A |
| BC57 |  | 560 |
| BE57 |  | 2000A-3200A FREE STANDING |
| BF57 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG57 | 900*2+J19 | 1800 |
| BH57 | 300*2+K19 | 600 |
| BI57 | L19+300+700 | 1000 |
| BJ57 | 0.28*(E50+E47) | 783.6582505924214 |
| BK57 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| B58 |  | SUB-TOTAL (A2) |
| C58 |  | (blank) |
| D58 |  | (blank) |
| E58 | E56/0.75 | 5784.144230563109 |
| AQ58 |  | 23240 |
| AR58 |  | 1 |
| AS58 |  | 25,000/17,950 |
| AT58 |  | 800, 1000 |
| AU58 |  | korea |
| BB58 |  | CT 300/5A |
| BC58 |  | 630 |
| BE58 |  | 4000A-6300A FREE STANDING |
| BF58 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG58 | 900*2+J19 | 1800 |
| BH58 | 300*2+K19+300 | 900 |
| BI58 | L19+250+700 | 950 |
| BJ58 | 0.28*(E50+E47) | 783.6582505924214 |
| BK58 | 0.15*E47+0.15*(E48+E49+E50) | 419.8169199602257 |
| B59 |  | SELLING (A3) |
| C59 |  | (blank) |
| D59 |  | 0.7 |
| E59 | E58/D59 | 8263.063186518728 |
| AQ59 |  | 23005 |
| AR59 |  | 1 |
| AS59 |  | 30,910/15,100 |
| AT59 |  | 1000 |
| AU59 |  | korea |
| BB59 |  | CT 400/5A |
| BC59 |  | 750 |
| AQ60 |  | 25000 |
| AR60 |  | 2 |
| AS60 |  | 25,000/25,000 |
| AT60 |  | 1200 |
| AU60 |  | korea |
| BB60 |  | CT 500/5A |
| BC60 |  | 785 |
| B61 |  | METERING |
| C61 |  | QTY |
| D61 |  | UNIT |
| E61 |  | TOTAL |
| AQ61 |  | 30910 |
| AR61 |  | 2 |
| AS61 |  | 30,910/30,910 |
| AT61 |  | 1500, 1600 |
| AU61 |  | korea |
| BB61 |  | CT 600/5A |
| BC61 |  | 900 |
| B62 |  | PM2120 |
| C62 |  | 1 |
| D62 |  | 15000 |
| E62 | D62*C62 | 15000 |
| AQ62 |  | 24510 |
| AR62 |  | 2 |
| AS62 |  | 49,020/49,020 |
| AT62 |  | 2000 |
| AU62 |  | korea |
| BB62 |  | CT 800/5A |
| BC62 |  | 1200 |
| B63 |  | CT |
| C63 |  | 3 |
| D63 | IFERROR(VLOOKUP($E$25,$BB$47:$BB$72:$BC$47:$BC$72,2,FALSE),0) | 560 |
| E63 | D63*C63 | 1680 |
| AQ63 |  | 52147.5 |
| AR63 |  | 3 |
| AS63 |  | 34,765 x 3 |
| AT63 |  | 2500, 3000 |
| AU63 |  | korea |
| BB63 |  | CT 1000/5A |
| BC63 |  | 1300 |
| B64 |  | MCB |
| C64 |  | 1 |
| D64 |  | 820 |
| E64 | D64*C64 | 820 |
| AQ64 |  | 63472.5 |
| AR64 |  | 3 |
| AS64 |  | 126945 |
| AT64 |  | 3200 |
| AU64 |  | korea |
| BB64 |  | CT 1200/5A |
| BC64 |  | 1500 |
| B65 |  | PT |
| C65 |  | 1 |
| D65 |  | 2500 |
| E65 | IF(OR($G$5=$AW$38,$G$5=$AW$39,$G$5=$AW$40,$G$5=$AW$41),D65*C65,0) | 0 |
| AQ65 |  | 84632.5 |
| AR65 |  | 3 |
| AS65 |  | 169265 |
| AT65 |  | 4000 |
| AU65 |  | korea |
| BB65 |  | CT 1500/5A |
| BC65 |  | 1850 |
| B66 |  | WIRING AND OTHERS |
| C66 |  | 1 |
| D66 |  | 1500 |
| E66 | D66*C66 | 1500 |
| AQ66 |  | 113845 |
| AR66 |  | 4 |
| AS66 |  | 227690 |
| AT66 |  | 5000 |
| AU66 |  | korea |
| BB66 |  | CT 1600/5A |
| BC66 |  | 2000 |
| B67 |  | TOTAL |
| C67 |  | (blank) |
| D67 |  | (blank) |
| E67 | SUM(E62:E66) | 19000 |
| AQ67 |  | 150080 |
| AR67 |  | 4 |
| AS67 |  | 67,490/30,200 |
| AT67 |  | 6300 |
| AU67 |  | korea |
| BB67 |  | CT 2000/5A |
| BC67 |  | 2450 |
| B68 |  | (blank) |
| C68 |  | (blank) |
| D68 |  | (blank) |
| E68 |  | (blank) |
| BB68 |  | CT 2500/5A |
| BC68 |  | 2850 |
| B69 |  | ACESSORIES |
| C69 |  | QTY |
| D69 |  | UNIT |
| E69 |  | TOTAL |
| AS69 |  | 10545 |
| BB69 |  | CT 3000/5A |
| BC69 |  | 3400 |
| B70 |  | WITH OUT PILOT LIGHT |
| C70 |  | 1 |
| D70 | IF($B$70=$AJ$71,0,200) | 0 |
| E70 | D70*C70 | 0 |
| AS70 |  | 21090 |
| BB70 |  | CT 4000/5A |
| BC70 |  | 4000 |
| B71 | IF(AND($B$5=$AS$27,$E$12=$AO$86),"VIEWING GLASS",IF(AND($B$5=$AS$27,$E$12=$AO$87),"VIEWING GLASS",IF(AND($B$5=$AS$27,$E$12=$AO$88),"VIEWING GLASS",IF(AND($B$5=$AS$26,$E$12=$AO$86),"VIEWING GLASS",IF(AND($B$5=$AS$26,$E$12=$AO$87),"VIEWING GLASS",IF(AND($B$5=$AS$26,$E$12=$AO$88),"VIEWING GLASS",IF(OR($B$5=$AS$25,$B$5=$AS$28),IF(OR($E$12=$AO$86,$E$12=$AO$87,$E$12=$AO$88),IF($B$70=$AJ$70,"VIEWING GLASS"),"NO VIEWING GLASS")))))))) | False |
| C71 |  | 1 |
| D71 | IF($B$71="NO VIEWING GLASS",0,IF($B$71="VIEWING GLASS",IF(OR($B$8=$AS$15,$B$8=$BB$34,$B$8=$BH$20,$B$8=$BE$50,$B$8=$BE$51),750,IF($B$71="VIEWING GLASS",IF(OR($B$8=$AS$16,$B$8=$BH$21,$B$8=$BB$35,$B$8=$BE$52),1500,IF($B$71="VIEWING GLASS",IF(OR($B$8=$AS$17,$B$8=$AS$18,$B$8=$BH$22,$B$8=$BH$23,$B$8=$BB$36,$B$8=$BB$37,$B$8=$BE$53,$B$8=$BE$54),3000,IF($B$71="VIEWING GLASS",IF(OR($B$8=$AS$19,$B$8=$BH$24,$B$8=$BB$38,$B$8=$BE$55,$B$8=$BE$56),6000,9000))))))))) | False |
| E71 | D71*C71 | 0 |
| BB71 |  | CT 5000/5A |
| BC71 |  | 5200 |
| B72 |  | TOTAL |
| C72 |  | (blank) |
| D72 |  | (blank) |
| E72 | SUM(E70:E71) | 0 |
| BB72 |  | CT 6000/5A |
| BC72 |  | 5800 |
| B73 |  | (blank) |
| C73 |  | (blank) |
| D73 |  | (blank) |
| E73 |  | (blank) |
| B74 |  | (blank) |
| C74 |  | (blank) |
| D74 |  | (blank) |
| E74 |  | (blank) |
| B75 |  | ACCESSORIES & OTHERS |
| C75 |  | QTY |
| D75 |  | UNIT |
| E75 |  | TOTAL |
| B76 |  | (blank) |
| C76 |  | 1 |
| D76 |  | 0 |
| E76 | D76*C76 | 0 |
| B77 |  | (blank) |
| C77 |  | 1 |
| D77 |  | 0 |
| E77 | D77*C77 | 0 |
| B78 |  | (blank) |
| C78 |  | 1 |
| D78 |  | 0 |
| E78 | D78*C78 | 0 |
| B79 |  | (blank) |
| C79 |  | 1 |
| D79 |  | 0 |
| E79 | D79*C79 | 0 |
| B80 |  | (blank) |
| C80 |  | 1 |
| D80 |  | 0 |
| E80 | D80*C80 | 0 |
| B81 |  | (blank) |
| C81 |  | 1 |
| D81 |  | 0 |
| E81 | D81*C81 | 0 |
| Z81 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", "& Z90&""& Z89&""& Z88&" w/ chassis, "& Z91&" complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I.  ( ga # 16 ), w/ grounding bus, w/ rubber, w/ chassis, powder coated finished complete w/ universal lugs. |
| B82 |  | (blank) |
| C82 |  | 1 |
| D82 |  | 0 |
| E82 | D82*C82 | 0 |
| Z82 |  | (blank) |
| B83 |  | (blank) |
| C83 |  | 1 |
| D83 |  | 0 |
| E83 | D83*C83 | 0 |
| Z83 |  | (blank) |
| B84 |  | (blank) |
| C84 |  | 1 |
| D84 |  | 0 |
| E84 | D84*C84 | 0 |
| Z84 |  | (blank) |
| B85 |  | (blank) |
| C85 |  | 1 |
| D85 |  | 0 |
| E85 | D85*C85 | 0 |
| Z85 |  | (blank) |
| AQ85 | VLOOKUP($E$12,$AO$85:$AP$88,2,FALSE) | 498200 |
| AR85 |  | NEMA 1 |
| AS85 | 0 | 0 |
| AT85 | VLOOKUP($E$12,$AR$85:$AS$88,2,FALSE) | 236 |
| B86 |  | (blank) |
| C86 |  | 1 |
| D86 |  | 0 |
| E86 | D86*C86 | 0 |
| Z86 |  | (blank) |
| AR86 |  | NEMA 12 |
| AS86 | C29*D29 | 236 |
| B87 |  | (blank) |
| C87 |  | 1 |
| D87 |  | 0 |
| E87 | D87*C87 | 0 |
| Z87 |  | (blank) |
| AR87 |  | NEMA 3R |
| AS87 | AS86 | 236 |
| B88 |  | (blank) |
| C88 |  | 1 |
| D88 |  | 0 |
| E88 | D88*C88 | 0 |
| Z88 |  | (blank) |
| AR88 |  | NEMA 4X |
| AS88 | AS87 | 236 |
| B89 |  | (blank) |
| C89 |  | 1 |
| D89 |  | 0 |
| E89 | D89*C89 | 0 |
| Z89 | IF($E$12=$AO$86,", w/ rubber,",IF($E$12=$AO$85,",",", w/ canopy, w/ rubber,")) | , w/ rubber, |
| B90 |  | (blank) |
| C90 |  | 1 |
| D90 |  | 0 |
| E90 | D90*C90 | 0 |
| Z90 | IF(OR($G$5=$AW$36,$G$5=$AW$37,$G$5=$AW$35),"w/ neutral bus, w/ grounding bus", "w/ grounding bus") | w/ grounding bus |
| B91 |  | (blank) |
| C91 |  | 1 |
| D91 |  | 0 |
| E91 | D91*C91 | 0 |
| Z91 | IF(OR($D$21=$AJ$26,$D$21=$AJ$27,$D$21=$AJ$28),"Hairline finished","powder coated finished") | powder coated finished |
| B92 |  | (blank) |
| C92 |  | 1 |
| D92 |  | 0 |
| E92 | D92*C92 | 0 |
| Z92 |  | PANELBOARD |
| B93 |  | (blank) |
| C93 |  | 1 |
| D93 |  | 0 |
| E93 | D93*C93 | 0 |
| Z93 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", "& Z90&""& Z89&""& Z88&" w/ chassis, w/ deadfront, "& Z91&" complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I.  ( ga # 16 ), w/ grounding bus, w/ rubber, w/ chassis, w/ deadfront, powder coated finished complete w/ universal lugs. |
| B94 |  | (blank) |
| C94 |  | 1 |
| D94 |  | 0 |
| E94 | D94*C94 | 0 |
| Z94 |  | (blank) |
| B95 |  | (blank) |
| C95 |  | 1 |
| D95 |  | 0 |
| E95 | D95*C95 | 0 |
| Z95 |  | (blank) |
| B96 |  | (blank) |
| C96 |  | 1 |
| D96 |  | 0 |
| E96 | D96*C96 | 0 |
| Z96 |  | ATS |
| B97 |  | (blank) |
| C97 |  | 1 |
| D97 |  | 0 |
| E97 | D97*C97 | 0 |
| Z97 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ intelligence system, w/ pilot light, "& Z90&""& Z89&""& Z88&" w/ chassis, w/ deadfront, "& Z91&", complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I.  ( ga # 16 ), w/ intelligence system, w/ pilot light, w/ grounding bus, w/ rubber, w/ chassis, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| B98 |  | (blank) |
| C98 |  | 1 |
| D98 |  | 0 |
| E98 | D98*C98 | 0 |
| Z98 |  | (blank) |
| B99 |  | (blank) |
| C99 |  | 1 |
| D99 |  | 0 |
| E99 | D99*C99 | 0 |
| Z99 |  | (blank) |
| B100 |  | (blank) |
| C100 |  | 1 |
| D100 |  | 0 |
| E100 | D100*C100 | 0 |
| Z100 |  | (blank) |
| B101 |  | (blank) |
| C101 |  | 1 |
| D101 |  | 0 |
| E101 | D101*C101 | 0 |
| Z101 |  | MTS |
| B102 |  | (blank) |
| C102 |  | 1 |
| D102 |  | 0 |
| E102 | D102*C102 | 0 |
| Z102 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ mechanical interlock, w/ pilot light, "& Z90&""& Z89&""& Z88&" w/ chassis, w/ deadfront, "& Z91&", complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I.  ( ga # 16 ), w/ mechanical interlock, w/ pilot light, w/ grounding bus, w/ rubber, w/ chassis, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| B103 |  | (blank) |
| C103 |  | 1 |
| D103 |  | 0 |
| E103 | D103*C103 | 0 |
| Z103 |  | (blank) |
| B104 |  | (blank) |
| C104 |  | 1 |
| D104 |  | 0 |
| E104 | D104*C104 | 0 |
| Z104 |  | (blank) |
| B105 |  | (blank) |
| C105 |  | 1 |
| D105 |  | 0 |
| E105 | D105*C105 | 0 |
| Z105 |  | FREE STANDING |
| B106 |  | TOTAL |
| C106 |  | (blank) |
| D106 |  | (blank) |
| E106 | SUM(E76:E105) | 0 |
| Z106 |  | PANELBOARD |
| Z107 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ extension bus, "& Z90&""& Z89&""& Z88&" w/ chassis, w/ deadfront, "& Z91&" complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I.  ( ga # 16 ), w/ extension bus, w/ grounding bus, w/ rubber, w/ chassis, w/ deadfront, powder coated finished complete w/ universal lugs. |
| Z108 |  | (blank) |
| Z109 |  | (blank) |
| Z110 |  | ATS |
| Z111 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ intelligence system, w/ pilot light, w/ extensions bus, "& Z90&""& Z89&""& Z88&" w/ chassis, w/ deadfront, "& Z91&", complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I.  ( ga # 16 ), w/ intelligence system, w/ pilot light, w/ extensions bus, w/ grounding bus, w/ rubber, w/ chassis, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| Z112 |  | (blank) |
| Z113 |  | (blank) |
| Z114 |  | (blank) |
| Z115 |  | MTS |
| Z116 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ mechanical interlock, w/ pilot light, w/ extension bus, "& Z90&""& Z89&""& Z88&" w/ chassis, w/ deadfront, "& Z91&", complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I.  ( ga # 16 ), w/ mechanical interlock, w/ pilot light, w/ extension bus, w/ grounding bus, w/ rubber, w/ chassis, w/ deadfront, powder coated finished, complete w/ universal lugs. |

## SYNCHRONIZING

| Cell | Original formula | Cached sample |
| --- | --- | --- |
| B12 |  | H |
| C12 |  | 2100 |
| D12 |  | MM |
| E12 |  | NEMA 12 |
| B13 |  | W |
| C13 |  | 800 |
| D13 |  | MM |
| E13 |  | (blank) |
| B14 |  | D |
| C14 |  | 1200 |
| D14 |  | MM |
| E14 |  | (blank) |
| AS15 |  | 15A-100A |
| AT15 | SUM(W21:W38)/2+150+J19+70+130 | 350 |
| AU15 | 120+J21*2+K19+120 | 240 |
| AV15 | L19+50+40 | 90 |
| AW15 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| AX15 | 150*R21*H21*G21 | 0 |
| AY15 | 0.4*(E47+E50) | 0 |
| AZ15 | 0.15*E47+0.15*(E48+E49+E50) | 8454.962702085246 |
| AQ16 |  | WT/mm2 |
| AS16 |  | 125A-250A |
| AT16 | SUM(W21:W38)/2+200+J19+50+130 | 380 |
| AU16 | 120+J21*2+K19+120 | 240 |
| AV16 | L19+40+55 | 95 |
| AW16 | H19*(300+SUM(W21:W38)/2)*R19 | 0 |
| AX16 | 200*R21*H21*G21 | 0 |
| AY16 | 0.4*(E47+E50) | 0 |
| AZ16 | 0.15*E47+0.15*(E48+E49+E50) | 8454.962702085246 |
| BB16 |  | METALCLAD ELECTRIC CORPORATION |
| BH16 |  | MTS COMPUTATIONS |
| B17 |  | BODY (MM2) |
| C17 | ((((70+30+30+26+26)*1880)*2)*J8)+(((210*2050)*4)*J8)+(((225*1000)*4)*J8)+(((280*1140)*4)*J8)+(((1960*1051)*2)*J8)+((2100*1031)*J8)+(((1030*890)*2)*J8)+((980*633)) | 13321880 |
| D17 |  | NUMBER OF WOODWARD CONTROL MODULE ( SYNCHRO ) |
| E17 |  | (blank) |
| Z17 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),$Z$80,IF($B$5=$AS$26,IF(OR(B8=BB38,B8=BB39,B8=BB40),Z110,Z96),IF($B$5=$AS$27,IF(OR(B8=BH24,B8=BH25,B8=BH26),Z115,Z101),IF(OR(B8=AS20,B8=AS21,B8=AS19,B8=BE55,B8=BE56,B8=BE57,B8=BE58),Z106,Z92)))) | Fabricated and assembled in NEMA 12 enclosure using G.I. 2.0mm ( ga # 14 ), w/ extension bus, w/ grounding bus, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished complete w/ universal lugs. |
| AA17 |  | (blank) |
| AB17 |  | (blank) |
| AC17 |  | (blank) |
| AD17 |  | (blank) |
| AE17 |  | (blank) |
| AF17 |  | (blank) |
| AG17 |  | (blank) |
| AQ17 | AP17/AK17 | 9.722222222222223e-06 |
| AS17 |  | 300A-400A |
| AT17 | SUM(W21:W38)/2+250+J19+50+150 | 450 |
| AU17 | 200+J21*2+K19+200 | 400 |
| AV17 | L19+30+55+20 | 105 |
| AW17 | H19*(300+SUM(W21:W38)/2)*R19 | 0 |
| AX17 | 240*R21*H21*G21 | 0 |
| AY17 | 0.4*(E47+E50) | 0 |
| AZ17 | 0.15*E47+0.15*(E48+E49+E50) | 8454.962702085246 |
| B18 |  | Dead Front (MM2) |
| C18 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,C12*C13) | 1680000 |
| D18 |  | (blank) |
| E18 |  | (blank) |
| Z18 |  | (blank) |
| AA18 |  | (blank) |
| AB18 |  | (blank) |
| AC18 |  | (blank) |
| AD18 |  | (blank) |
| AE18 |  | (blank) |
| AF18 |  | (blank) |
| AG18 |  | (blank) |
| AQ18 | AP18/AK18 | 9.722222222222223e-06 |
| AS18 |  | 500A-600A |
| AT18 | SUM(W21:W38)/2+300+J19+50+170 | 520 |
| AU18 | 250+J21*2+K19+250 | 500 |
| AV18 | L19+50+55+20 | 125 |
| AW18 | H19*(300+SUM(W21:W38)/2)*R19 | 0 |
| AX18 | 240*R21*H21*G21 | 0 |
| AY18 | 0.4*(E47+E50) | 0 |
| AZ18 | 0.15*E47+0.15*(E48+E49+E50) | 8454.962702085246 |
| BB18 |  | ATS WITH ENCLOSURE, WITH INTELLIGENCE SYSTEM |
| BE18 |  | APRIL 2011 PRICE LIST |
| B19 |  | ACRYLYC DEADFRONT |
| C19 | C12*C13 | 1680000 |
| D19 |  | 1 |
| E19 |  | (blank) |
| G19 |  | 1 |
| H19 |  | (blank) |
| I19 |  | (blank) |
| J19 |  | (blank) |
| K19 |  | (blank) |
| L19 |  | (blank) |
| M19 |  | (blank) |
| N19 |  | (blank) |
| O19 |  | (blank) |
| P19 |  | (blank) |
| Q19 |  | (blank) |
| R19 |  | (blank) |
| S19 |  | (blank) |
| T19 | VLOOKUP($B$5,$AS$25:$AU$30,3,FALSE) | 0 |
| U19 | IF($B$5=$AS$25,VLOOKUP($B$8,$AS$15:$AX$21,5,FALSE),IF($B$5=$AS$26,VLOOKUP($B$8,$BB$34:$BG$41,6,FALSE),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BL$26,2,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,2,FALSE),0)))) | 0 |
| V19 | VLOOKUP($B$5,$AS$25:$AS$28:$AS$25:$AU$28,2,FALSE) | 0 |
| W19 | K19 | 0 |
| X19 | T19+U19+V19 | 0 |
| Z19 |  | (blank) |
| AA19 |  | (blank) |
| AB19 |  | (blank) |
| AC19 |  | (blank) |
| AD19 |  | (blank) |
| AE19 |  | (blank) |
| AF19 |  | (blank) |
| AG19 |  | (blank) |
| AQ19 | AP19/AK19 | 1.0069444444444445e-05 |
| AS19 |  | 700A-1600A |
| AT19 | SUM(W21:W38)/2+500+J19+100+300 | 900 |
| AU19 | 300+J21*2+K19+300 | 600 |
| AV19 | L19+100+600 | 700 |
| AW19 | H19*(300+SUM(W21:W38)/1)*R19 | 0 |
| AX19 | 300*R21*H21*G21 | 0 |
| AY19 | 0.4*(E47+E50) | 0 |
| AZ19 | 0.15*E47+0.15*(E48+E49+E50) | 8454.962702085246 |
| BB19 |  | RATING |
| BC19 |  | CAT. # |
| BD19 |  | PRICE 220V |
| BE19 |  | PRICE 480V |
| BF19 |  | ENCLOSURE SIZE |
| BH19 |  | RATING |
| BI19 |  | MAIN BUSBAR |
| BJ19 |  | H |
| BK19 |  | W |
| BL19 |  | D |
| BM19 |  | COST OF LABOR |
| BN19 |  | MARK UP |
| BO19 |  | MECHANICAL INT |
| BP19 |  | BUSBAR |
| B20 |  | CANOPY |
| C20 | (165+C13)*(65+C13) | 834725 |
| D20 |  | (blank) |
| E20 |  | (blank) |
| G20 |  | BRANCHES |
| H20 |  | (blank) |
| I20 |  | (blank) |
| J20 |  | (blank) |
| K20 |  | (blank) |
| L20 |  | (blank) |
| M20 |  | (blank) |
| N20 |  | (blank) |
| O20 |  | (blank) |
| P20 |  | (blank) |
| Q20 |  | (blank) |
| R20 |  | (blank) |
| S20 |  | (blank) |
| T20 |  | (blank) |
| U20 |  | (blank) |
| V20 |  | (blank) |
| W20 |  | (blank) |
| X20 |  | (blank) |
| Z20 | IF($B$5=$AS$28,"RATING :","MAIN :") | MAIN : |
| AA20 | G19 | 1 |
| AB20 | IF(I19="","",I19) | (blank) |
| AC20 | IF(H19=3,"3P",IF(H19=2,"2P",IF(H19=1,"1P",IF(H19=4,"4P","")))) | (blank) |
| AD20 | IF(AC20="1P","230V",G5) | 230V |
| AE20 | IF($AF$20="","",IF(OR(AD20=$AW$32,AD20=$AW$33,AD20=$AW$34),N19,O19)) | (blank) |
| AF20 | IF(AG20="","",VLOOKUP(AG20,$M$45:$T$2693,8,FALSE)) | (blank) |
| AG20 | IF(M19="","",M19) | (blank) |
| AQ20 | AP20/AK20 | 1.388888888888889e-05 |
| AS20 |  | 2000A-3200A |
| AT20 | SUM(W21:W38)/1+500+J19+200+400 | 1100 |
| AU20 | 400+K19+250 | 650 |
| AV20 | L19+250+700 | 950 |
| AW20 | H19*(2000+SUM(W21:W38)/1)*R19 | 0 |
| AX20 | 500*R21*H21*G21 | 0 |
| AY20 | 0.4*(E47+E50) | 0 |
| AZ20 | 0.15*E47+0.15*(E48+E49+E50) | 8454.962702085246 |
| BB20 |  | 60AT/60AF |
| BC20 |  | EZD |
| BD20 |  | 30240 |
| BE20 |  | 36540 |
| BF20 |  | 23" X 20" X 12" |
| BH20 |  | 20A-100A |
| BI20 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BJ20 | SUM(W21:W38)/2+240+J19+70+130 | 440 |
| BK20 | 100+K19+50+K19+100 | 250 |
| BL20 | L19+50+40 | 90 |
| BM20 | 0.4*(E48+E51) | 22546.567205560656 |
| BN20 | 0.2*E48+0.15*(E49+E50+E51) | 11273.283602780328 |
| BO20 |  | 200 |
| BP20 | 150*R21*H21*G21 | 0 |
| BQ20 |  | BRANCES BUSBAR |
| B21 |  | PLATE LOSSES |
| C21 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,C12*C13)*2 | 3360000 |
| D21 | IF($E$12=$AO$87,IF(OR(B8=AS19,B8=AS20,B8=AS21,B8=BH24,B8=BH25,B8=BH26,B8=BB38,B8=BB40,B8=BB39,B8=BE55,B8=BE56,B8=BE57,B8=BE58),AJ102,AJ101),IF(OR(B8=AS19,B8=AS20,B8=AS21,B8=BH24,B8=BH25,B8=BH26,B8=BB38,B8=BB40,B8=BB39,B8=BE55,B8=BE56,B8=BE57,B8=BE58),AJ95,AJ94)) | G.I. 2.0mm ( ga # 14 ) |
| E21 |  | (blank) |
| G21 |  | (blank) |
| H21 |  | (blank) |
| I21 |  | (blank) |
| J21 |  | (blank) |
| K21 |  | (blank) |
| L21 |  | (blank) |
| M21 |  | (blank) |
| N21 |  | (blank) |
| O21 |  | (blank) |
| P21 |  | (blank) |
| Q21 |  | (blank) |
| R21 |  | (blank) |
| S21 |  | (blank) |
| T21 | Q21*G21 | 0 |
| U21 | IF($B$5=$AS$25,VLOOKUP($B$8,AS15:$AX$21,6,FALSE),IF($B$5=$AS$26,IF($B$8=$BB$41,VLOOKUP($B$8,$BB$34:$BO$41,14,FALSE),IF($B$5=$AS$26,IF(OR($G$5=$AW$32,$G$5=$AW$33,$G$5=$AW$34,$G$5=$AW$38,$G$5=$AW$39,$G$5=$AW$40,$G$5=$AW$41),VLOOKUP($B$8,$BB$34:$BO$40,13,FALSE),VLOOKUP($B$8,$BB$34:$BO$40,14,FALSE)),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BP$26,9,FALSE)))))) | 0 |
| V21 | S21*G21 | 0 |
| W21 | K21*G21 | 0 |
| X21 | T21+U21+V21 | 0 |
| Z21 |  | BRANCHES : |
| AA21 | IF(G21="","",G21) | (blank) |
| AB21 | IF(I21="","",I21) | (blank) |
| AC21 | IF(H21=3,"3P",IF(H21=2,"2P",IF(H21=1,"1P",IF(H21=4,"4P","")))) | (blank) |
| AD21 | IF(AC21="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE21 | IF(AF21="","",IF(OR(AD21=$AW$32,AD21=$AW$33,AD21=$AW$34),N21,O21)) | (blank) |
| AF21 | IFERROR(IF(AG21="","",VLOOKUP(AG21,$M$45:$T$2693,8,FALSE)),AF20) | (blank) |
| AG21 | IF(M21="","",M21) | (blank) |
| AQ21 | AP21/AK21 | 1.5972222222222224e-05 |
| AS21 |  | 4000A-6000A |
| AT21 | SUM(W21:W38)/1+600+J19+200+400 | 1200 |
| AU21 | 500+K19+250 | 750 |
| AV21 | L19+250+700 | 950 |
| AW21 | H19*(2000+SUM(W21:W38)/1)*R19 | 0 |
| AX21 | 500*R21*H21*G21 | 0 |
| AY21 | 0.4*(E47+E50) | 0 |
| AZ21 | 0.15*E47+0.15*(E48+E49+E50) | 8454.962702085246 |
| BB21 |  | 225AF |
| BC21 |  | EZD, FEV |
| BD21 |  | 34419 |
| BE21 |  | 40719 |
| BF21 |  | 23" X 20" X 12" |
| BH21 |  | 125A-250A |
| BI21 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BJ21 | SUM(W21:W38)/2+270+J19+165 | 435 |
| BK21 | 100+K19+50+K19+100 | 250 |
| BL21 | L19+40+55 | 95 |
| BM21 | 0.4*(E48+E51) | 22546.567205560656 |
| BN21 | 0.2*E48+0.15*(E49+E50+E51) | 11273.283602780328 |
| BO21 |  | 200 |
| BP21 | 200*R21*H21*G21 | 0 |
| BQ21 | IF(H21=4, "1250", "1150")*G21 | 0 |
| B22 |  | BASE PLATE |
| C22 | C12*80*2*J8 | 336000 |
| D22 |  | (blank) |
| E22 |  | (blank) |
| G22 |  | (blank) |
| H22 |  | (blank) |
| I22 |  | (blank) |
| J22 |  | (blank) |
| K22 |  | (blank) |
| L22 |  | (blank) |
| M22 |  | (blank) |
| N22 |  | (blank) |
| O22 |  | (blank) |
| P22 |  | (blank) |
| Q22 |  | (blank) |
| R22 |  | (blank) |
| S22 |  | (blank) |
| T22 | Q22*G22 | 0 |
| U22 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R22*H22,IF($B$8=$BH$21,200*R22*H22,IF($B$8=$BH$22,200*R22*H22,IF($B$8=$BH$23,240*R22*H22,IF($B$8=$BH$24,300*R22*H22,IF($B$8=$BH$25,500*R22*H22,IF($B$8=$BH$26,(BQ22*R22*H22),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R22*H22,IF($B$8=$AS$16,200*R22*H22,IF($B$8=$AS$17,240*R22*H22,IF($B$8=$AS$18,240*R22*H22,IF($B$8=$AS$19,300*R22*H22,IF($B$8=$AS$20,500*R22*H22,IF($B$8=$AS$21,500*R22*H22,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R22*H22,IF($B$8=$BB$35,200*R22*H22,IF($B$8=$BB$36,240*R22*H22,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R22*H22,IF($G$5=$AW$33,240*R22*H22,IF($G$5=$AW$34,240*R22*H22,200*R22*H22))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R22*H22,IF($G$5=$AW$33,240*R22*H22,IF($G$5=$AW$34,240*R22*H22,600/2*R22*H22))),IF($B$8=$BB$39,600/2*R22*H22,IF($B$8=$BB$40,600/2*R22*H22,0))))))))))*G22 | 0 |
| V22 | S22*G22 | 0 |
| W22 | K22*G22 | 0 |
| X22 | T22+U22+V22 | 0 |
| Z22 |  | (blank) |
| AA22 | IF(G22="","",G22) | (blank) |
| AB22 | IF(I22="","",I22) | (blank) |
| AC22 | IF(H22=3,"3P",IF(H22=2,"2P",IF(H22=1,"1P",IF(H22=4,"4P","")))) | (blank) |
| AD22 | IF(AC22="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE22 | IF(AF22="","",IF(OR(AD22=$AW$32,AD22=$AW$33,AD22=$AW$34),N22,O22)) | (blank) |
| AF22 | IFERROR(IF(AG22="","",VLOOKUP(AG22,$M$45:$T$2693,8,FALSE)),AF21) | (blank) |
| AG22 | IF(M22="","",M22) | (blank) |
| AQ22 | AP22/AK22 | 2.013888888888889e-05 |
| BB22 |  | 400AF |
| BC22 |  | NBD, THJK |
| BD22 |  | 46200 |
| BE22 |  | 52500 |
| BF22 |  | 38" X 28" X 15" |
| BH22 |  | 300A-400A |
| BI22 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BJ22 | SUM(W21:W38)/2+250+J19+380 | 630 |
| BK22 | 100+K19+50+K19+100 | 250 |
| BL22 | L19+30+55+50 | 135 |
| BM22 | 0.4*(E48+E51) | 22546.567205560656 |
| BN22 | 0.2*E48+0.15*(E49+E50+E51) | 11273.283602780328 |
| BO22 |  | 300 |
| BP22 | 200*R21*H21*G21 | 0 |
| BQ22 | IF(H22=4, "1250", "1150")*G22 | 0 |
| B23 |  | TOTAL AREA (MM2) |
| C23 | AQ84 | 18697880 |
| D23 | VLOOKUP($D$21,$AJ$91:$AM$111,4,FALSE) | 0.0010514646600376244 |
| E23 | IF($J$8="",D23*C23,D23*C23*J8) | 19660.160037624297 |
| G23 |  | (blank) |
| H23 |  | (blank) |
| I23 |  | (blank) |
| J23 |  | (blank) |
| K23 |  | (blank) |
| L23 |  | (blank) |
| M23 |  | (blank) |
| N23 |  | (blank) |
| O23 |  | (blank) |
| P23 |  | (blank) |
| Q23 |  | (blank) |
| R23 |  | (blank) |
| S23 |  | (blank) |
| T23 | Q23*G23 | 0 |
| U23 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R23*H23,IF($B$8=$BH$21,200*R23*H23,IF($B$8=$BH$22,200*R23*H23,IF($B$8=$BH$23,240*R23*H23,IF($B$8=$BH$24,300*R23*H23,IF($B$8=$BH$25,500*R23*H23,IF($B$8=$BH$26,(BQ23*R23*H23),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R23*H23,IF($B$8=$AS$16,200*R23*H23,IF($B$8=$AS$17,240*R23*H23,IF($B$8=$AS$18,240*R23*H23,IF($B$8=$AS$19,300*R23*H23,IF($B$8=$AS$20,500*R23*H23,IF($B$8=$AS$21,500*R23*H23,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R23*H23,IF($B$8=$BB$35,200*R23*H23,IF($B$8=$BB$36,240*R23*H23,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R23*H23,IF($G$5=$AW$33,240*R23*H23,IF($G$5=$AW$34,240*R23*H23,200*R23*H23))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R23*H23,IF($G$5=$AW$33,240*R23*H23,IF($G$5=$AW$34,240*R23*H23,600/2*R23*H23))),IF($B$8=$BB$39,600/2*R23*H23,IF($B$8=$BB$40,600/2*R23*H23,0))))))))))*G23 | 0 |
| V23 | S23*G23 | 0 |
| W23 | K23*G23 | 0 |
| X23 | T23+U23+V23 | 0 |
| Z23 |  | (blank) |
| AA23 | IF(G23="","",G23) | (blank) |
| AB23 | IF(I23="","",I23) | (blank) |
| AC23 | IF(H23=3,"3P",IF(H23=2,"2P",IF(H23=1,"1P",IF(H23=4,"4P","")))) | (blank) |
| AD23 | IF(AC23="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE23 | IF(AF23="","",IF(OR(AD23=$AW$32,AD23=$AW$33,AD23=$AW$34),N23,O23)) | (blank) |
| AF23 | IFERROR(IF(AG23="","",VLOOKUP(AG23,$M$45:$T$2693,8,FALSE)),AF22) | (blank) |
| AG23 | IF(M23="","",M23) | (blank) |
| AQ23 | AP23/AK23 | 2.013888888888889e-05 |
| BB23 |  | 600AF |
| BC23 |  | NBD, THJK |
| BD23 |  | 51397.5 |
| BE23 |  | 57697 |
| BF23 |  | 38" X 28" X 15" |
| BH23 |  | 500A-600A |
| BI23 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BJ23 | SUM(W21:W38)/2+300+J19+445 | 745 |
| BK23 | 100+K19+50+K19+100 | 250 |
| BL23 | L19+50+55+40 | 145 |
| BM23 | 0.4*(E48+E51) | 22546.567205560656 |
| BN23 | 0.2*E48+0.15*(E49+E50+E51) | 11273.283602780328 |
| BO23 |  | 500 |
| BP23 | 240*R21*H21*G21 | 0 |
| BQ23 | IF(H23=4, "1250", "1150")*G23 | 0 |
| B24 |  | TOTAL AREA (IN2) |
| C24 | 0.001548*C23 | 28944.318239999997 |
| D24 |  | (blank) |
| E24 |  | (blank) |
| G24 |  | (blank) |
| H24 |  | (blank) |
| I24 |  | (blank) |
| J24 |  | (blank) |
| K24 |  | (blank) |
| L24 |  | (blank) |
| M24 |  | (blank) |
| N24 |  | (blank) |
| O24 |  | (blank) |
| P24 |  | (blank) |
| Q24 |  | (blank) |
| R24 |  | (blank) |
| S24 |  | (blank) |
| T24 | Q24*G24 | 0 |
| U24 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R24*H24,IF($B$8=$BH$21,200*R24*H24,IF($B$8=$BH$22,200*R24*H24,IF($B$8=$BH$23,240*R24*H24,IF($B$8=$BH$24,300*R24*H24,IF($B$8=$BH$25,500*R24*H24,IF($B$8=$BH$26,(BQ24*R24*H24),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R24*H24,IF($B$8=$AS$16,200*R24*H24,IF($B$8=$AS$17,240*R24*H24,IF($B$8=$AS$18,240*R24*H24,IF($B$8=$AS$19,300*R24*H24,IF($B$8=$AS$20,500*R24*H24,IF($B$8=$AS$21,500*R24*H24,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R24*H24,IF($B$8=$BB$35,200*R24*H24,IF($B$8=$BB$36,240*R24*H24,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R24*H24,IF($G$5=$AW$33,240*R24*H24,IF($G$5=$AW$34,240*R24*H24,200*R24*H24))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R24*H24,IF($G$5=$AW$33,240*R24*H24,IF($G$5=$AW$34,240*R24*H24,600/2*R24*H24))),IF($B$8=$BB$39,600/2*R24*H24,IF($B$8=$BB$40,600/2*R24*H24,0))))))))))*G24 | 0 |
| V24 | S24*G24 | 0 |
| W24 | K24*G24 | 0 |
| X24 | T24+U24+V24 | 0 |
| Z24 |  | (blank) |
| AA24 | IF(G24="","",G24) | (blank) |
| AB24 | IF(I24="","",I24) | (blank) |
| AC24 | IF(H24=3,"3P",IF(H24=2,"2P",IF(H24=1,"1P",IF(H24=4,"4P","")))) | (blank) |
| AD24 | IF(AC24="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE24 | IF(AF24="","",IF(OR(AD24=$AW$32,AD24=$AW$33,AD24=$AW$34),N24,O24)) | (blank) |
| AF24 | IFERROR(IF(AG24="","",VLOOKUP(AG24,$M$45:$T$2693,8,FALSE)),AF23) | (blank) |
| AG24 | IF(M24="","",M24) | (blank) |
| AQ24 | AP24/AK24 | 2.013888888888889e-05 |
| AS24 |  | DESCRIPTION |
| AT24 |  | MAIN LUGS |
| AU24 |  | BREAKER |
| BB24 |  | 800AF |
| BC24 |  | MAL, NS, THKMA |
| BD24 |  | 66066 |
| BE24 |  | 72366 |
| BF24 |  | 62" X 38" X 18" |
| BH24 |  | 700A-1200A |
| BI24 | H19*(1200+SUM(W21:W38)/1)*R19 | 0 |
| BJ24 | SUM(W21:W38)/2+500+J19+1000 | 1500 |
| BK24 | 200+K19+200+K19+200 | 600 |
| BL24 | L19+200+700 | 900 |
| BM24 | 0.28*(E48+E51) | 15782.59704389246 |
| BN24 | 0.2*E48+0.15*(E49+E50+E51) | 11273.283602780328 |
| BO24 |  | 1000 |
| BP24 | 300*R21*H21*G21 | 0 |
| BQ24 | IF(H24=4, "1250", "1150")*G24 | 0 |
| B25 |  | METERING >>>> |
| C25 |  | (blank) |
| D25 |  | (blank) |
| E25 |  | CT 50/5A |
| G25 |  | (blank) |
| H25 |  | (blank) |
| I25 |  | (blank) |
| J25 |  | (blank) |
| K25 |  | (blank) |
| L25 |  | (blank) |
| M25 |  | (blank) |
| N25 |  | (blank) |
| O25 |  | (blank) |
| P25 |  | (blank) |
| Q25 |  | (blank) |
| R25 |  | (blank) |
| S25 |  | (blank) |
| T25 | Q25*G25 | 0 |
| U25 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R25*H25,IF($B$8=$BH$21,200*R25*H25,IF($B$8=$BH$22,200*R25*H25,IF($B$8=$BH$23,240*R25*H25,IF($B$8=$BH$24,300*R25*H25,IF($B$8=$BH$25,500*R25*H25,IF($B$8=$BH$26,(BQ25*R25*H25),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R25*H25,IF($B$8=$AS$16,200*R25*H25,IF($B$8=$AS$17,240*R25*H25,IF($B$8=$AS$18,240*R25*H25,IF($B$8=$AS$19,300*R25*H25,IF($B$8=$AS$20,500*R25*H25,IF($B$8=$AS$21,500*R25*H25,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R25*H25,IF($B$8=$BB$35,200*R25*H25,IF($B$8=$BB$36,240*R25*H25,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R25*H25,IF($G$5=$AW$33,240*R25*H25,IF($G$5=$AW$34,240*R25*H25,200*R25*H25))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R25*H25,IF($G$5=$AW$33,240*R25*H25,IF($G$5=$AW$34,240*R25*H25,600/2*R25*H25))),IF($B$8=$BB$39,600/2*R25*H25,IF($B$8=$BB$40,600/2*R25*H25,0))))))))))*G25 | 0 |
| V25 | S25*G25 | 0 |
| W25 | K25*G25 | 0 |
| X25 | T25+U25+V25 | 0 |
| Z25 |  | (blank) |
| AA25 | IF(G25="","",G25) | (blank) |
| AB25 | IF(I25="","",I25) | (blank) |
| AC25 | IF(H25=3,"3P",IF(H25=2,"2P",IF(H25=1,"1P",IF(H25=4,"4P","")))) | (blank) |
| AD25 | IF(AC25="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE25 | IF(AF25="","",IF(OR(AD25=$AW$32,AD25=$AW$33,AD25=$AW$34),N25,O25)) | (blank) |
| AF25 | IFERROR(IF(AG25="","",VLOOKUP(AG25,$M$45:$T$2693,8,FALSE)),AF24) | (blank) |
| AG25 | IF(M25="","",M25) | (blank) |
| AQ25 | AP25/AK25 | 2.4305555555555554e-05 |
| AS25 |  | SYNCHRONIZING PANELBOARD |
| AT25 | S19 | 0 |
| AU25 | Q19 | 0 |
| BB25 |  | 1000AF |
| BC25 |  | MAL, NS, THKMA |
| BD25 |  | 72765 |
| BE25 |  | 79065 |
| BF25 |  | 72" X 38" X 25" |
| BH25 |  | 1600A-3200A |
| BI25 | H19*(2400+SUM(W21:W38)/1)*R19 | 0 |
| BJ25 | SUM(W21:W38)/2+700+J19+1000 | 1700 |
| BK25 | 200+K19+200+K19+200 | 600 |
| BL25 | L19+400+700 | 1100 |
| BM25 | 0.28*(E48+E51) | 15782.59704389246 |
| BN25 | 0.2*E48+0.15*(E49+E50+E51) | 11273.283602780328 |
| BO25 |  | 1500 |
| BP25 | 500*R21*H21*G21 | 0 |
| BQ25 | IF(H25=4, "1250", "1150")*G25 | 0 |
| B26 |  | SUB TOTAL |
| C26 |  | (blank) |
| D26 |  | (blank) |
| E26 | SUM(E17:E25) | 19660.160037624297 |
| G26 |  | (blank) |
| H26 |  | (blank) |
| I26 |  | (blank) |
| J26 |  | (blank) |
| K26 |  | (blank) |
| L26 |  | (blank) |
| M26 |  | (blank) |
| N26 |  | (blank) |
| O26 |  | (blank) |
| P26 |  | (blank) |
| Q26 |  | (blank) |
| R26 |  | (blank) |
| S26 |  | (blank) |
| T26 | Q26*G26 | 0 |
| U26 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R26*H26,IF($B$8=$BH$21,200*R26*H26,IF($B$8=$BH$22,200*R26*H26,IF($B$8=$BH$23,240*R26*H26,IF($B$8=$BH$24,300*R26*H26,IF($B$8=$BH$25,500*R26*H26,IF($B$8=$BH$26,(BQ26*R26*H26),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R26*H26,IF($B$8=$AS$16,200*R26*H26,IF($B$8=$AS$17,240*R26*H26,IF($B$8=$AS$18,240*R26*H26,IF($B$8=$AS$19,300*R26*H26,IF($B$8=$AS$20,500*R26*H26,IF($B$8=$AS$21,500*R26*H26,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R26*H26,IF($B$8=$BB$35,200*R26*H26,IF($B$8=$BB$36,240*R26*H26,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R26*H26,IF($G$5=$AW$33,240*R26*H26,IF($G$5=$AW$34,240*R26*H26,200*R26*H26))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R26*H26,IF($G$5=$AW$33,240*R26*H26,IF($G$5=$AW$34,240*R26*H26,600/2*R26*H26))),IF($B$8=$BB$39,600/2*R26*H26,IF($B$8=$BB$40,600/2*R26*H26,0))))))))))*G26 | 0 |
| V26 | S26*G26 | 0 |
| W26 | K26*G26 | 0 |
| X26 | T26+U26+V26 | 0 |
| Z26 |  | (blank) |
| AA26 | IF(G26="","",G26) | (blank) |
| AB26 | IF(I26="","",I26) | (blank) |
| AC26 | IF(H26=3,"3P",IF(H26=2,"2P",IF(H26=1,"1P",IF(H26=4,"4P","")))) | (blank) |
| AD26 | IF(AC26="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE26 | IF(AF26="","",IF(OR(AD26=$AW$32,AD26=$AW$33,AD26=$AW$34),N26,O26)) | (blank) |
| AF26 | IFERROR(IF(AG26="","",VLOOKUP(AG26,$M$45:$T$2693,8,FALSE)),AF25) | (blank) |
| AG26 | IF(M26="","",M26) | (blank) |
| AS26 |  | AUTOMATIC TRANSFER SWITCH ( ATS ) |
| AT26 | S19*3 | 0 |
| AU26 | Q19*2 | 0 |
| BB26 |  | 1600AF |
| BC26 |  | SQ.D. NS |
| BD26 |  | 98000 |
| BE26 |  | 104000 |
| BF26 |  | 72" X 38" X 25" |
| BH26 |  | ACB |
| BI26 | H19*(1300)*R19 | 0 |
| BJ26 |  | 2100 |
| BK26 | 250+K19+250 | 500 |
| BL26 | L19+400+700 | 1100 |
| BM26 | 0.28*(E48+E51) | 15782.59704389246 |
| BN26 | 0.2*E48+0.15*(E49+E50+E51) | 11273.283602780328 |
| BO26 |  | 23000 |
| BP26 | (BQ21*R21*H21)+(1300*R19*H21)*G21 | 0 |
| BQ26 | IF(H26=4, "1250", "1150")*G26 | 0 |
| B27 |  | (blank) |
| C27 |  | (blank) |
| D27 |  | (blank) |
| E27 |  | (blank) |
| G27 |  | (blank) |
| H27 |  | (blank) |
| I27 |  | (blank) |
| J27 |  | (blank) |
| K27 |  | (blank) |
| L27 |  | (blank) |
| M27 |  | (blank) |
| N27 |  | (blank) |
| O27 |  | (blank) |
| P27 |  | (blank) |
| Q27 |  | (blank) |
| R27 |  | (blank) |
| S27 |  | (blank) |
| T27 | Q27*G27 | 0 |
| U27 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R27*H27,IF($B$8=$BH$21,200*R27*H27,IF($B$8=$BH$22,200*R27*H27,IF($B$8=$BH$23,240*R27*H27,IF($B$8=$BH$24,300*R27*H27,IF($B$8=$BH$25,500*R27*H27,IF($B$8=$BH$26,(BQ27*R27*H27),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R27*H27,IF($B$8=$AS$16,200*R27*H27,IF($B$8=$AS$17,240*R27*H27,IF($B$8=$AS$18,240*R27*H27,IF($B$8=$AS$19,300*R27*H27,IF($B$8=$AS$20,500*R27*H27,IF($B$8=$AS$21,500*R27*H27,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R27*H27,IF($B$8=$BB$35,200*R27*H27,IF($B$8=$BB$36,240*R27*H27,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R27*H27,IF($G$5=$AW$33,240*R27*H27,IF($G$5=$AW$34,240*R27*H27,200*R27*H27))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R27*H27,IF($G$5=$AW$33,240*R27*H27,IF($G$5=$AW$34,240*R27*H27,600/2*R27*H27))),IF($B$8=$BB$39,600/2*R27*H27,IF($B$8=$BB$40,600/2*R27*H27,0))))))))))*G27 | 0 |
| V27 | S27*G27 | 0 |
| W27 | K27*G27 | 0 |
| X27 | T27+U27+V27 | 0 |
| Z27 |  | (blank) |
| AA27 | IF(G27="","",G27) | (blank) |
| AB27 | IF(I27="","",I27) | (blank) |
| AC27 | IF(H27=3,"3P",IF(H27=2,"2P",IF(H27=1,"1P",IF(H27=4,"4P","")))) | (blank) |
| AD27 | IF(AC27="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE27 | IF(AF27="","",IF(OR(AD27=$AW$32,AD27=$AW$33,AD27=$AW$34),N27,O27)) | (blank) |
| AF27 | IFERROR(IF(AG27="","",VLOOKUP(AG27,$M$45:$T$2693,8,FALSE)),AF26) | (blank) |
| AG27 | IF(M27="","",M27) | (blank) |
| AS27 |  | MANUAL TRANSFER SWITCH ( MTS ) |
| AT27 | S19*3 | 0 |
| AU27 | Q19*2 | 0 |
| BB27 |  | 2000AF |
| BC27 |  | SQ.D. NS |
| BD27 |  | 147840 |
| BE27 |  | 154140 |
| BF27 |  | 80" X 40" X 48" |
| BJ27 | SUM(W21:W38)/2+700+J19+1000 | 1700 |
| BQ27 | IF(H27=4, "1250", "1150")*G27 | 0 |
| B28 |  | DESCRIPTION |
| C28 |  | QUANTITY |
| D28 |  | UNIT COST |
| E28 |  | AMOUNT |
| G28 |  | (blank) |
| H28 |  | (blank) |
| I28 |  | (blank) |
| J28 |  | (blank) |
| K28 |  | (blank) |
| L28 |  | (blank) |
| M28 |  | (blank) |
| N28 |  | (blank) |
| O28 |  | (blank) |
| P28 |  | (blank) |
| Q28 |  | (blank) |
| R28 |  | (blank) |
| S28 |  | (blank) |
| T28 | Q28*G28 | 0 |
| U28 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R28*H28,IF($B$8=$BH$21,200*R28*H28,IF($B$8=$BH$22,200*R28*H28,IF($B$8=$BH$23,240*R28*H28,IF($B$8=$BH$24,300*R28*H28,IF($B$8=$BH$25,500*R28*H28,IF($B$8=$BH$26,(BQ28*R28*H28),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R28*H28,IF($B$8=$AS$16,200*R28*H28,IF($B$8=$AS$17,240*R28*H28,IF($B$8=$AS$18,240*R28*H28,IF($B$8=$AS$19,300*R28*H28,IF($B$8=$AS$20,500*R28*H28,IF($B$8=$AS$21,500*R28*H28,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R28*H28,IF($B$8=$BB$35,200*R28*H28,IF($B$8=$BB$36,240*R28*H28,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R28*H28,IF($G$5=$AW$33,240*R28*H28,IF($G$5=$AW$34,240*R28*H28,200*R28*H28))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R28*H28,IF($G$5=$AW$33,240*R28*H28,IF($G$5=$AW$34,240*R28*H28,600/2*R28*H28))),IF($B$8=$BB$39,600/2*R28*H28,IF($B$8=$BB$40,600/2*R28*H28,0))))))))))*G28 | 0 |
| V28 | S28*G28 | 0 |
| W28 | K28*G28 | 0 |
| X28 | T28+U28+V28 | 0 |
| Z28 |  | (blank) |
| AA28 | IF(G28="","",G28) | (blank) |
| AB28 | IF(I28="","",I28) | (blank) |
| AC28 | IF(H28=3,"3P",IF(H28=2,"2P",IF(H28=1,"1P",IF(H28=4,"4P","")))) | (blank) |
| AD28 | IF(AC28="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE28 | IF(AF28="","",IF(OR(AD28=$AW$32,AD28=$AW$33,AD28=$AW$34),N28,O28)) | (blank) |
| AF28 | IFERROR(IF(AG28="","",VLOOKUP(AG28,$M$45:$T$2693,8,FALSE)),AF27) | (blank) |
| AG28 | IF(M28="","",M28) | (blank) |
| AS28 |  | ENCLOSED CIRCUIT BREAKER ( ECB ) |
| AT28 | S19 | 0 |
| AU28 | Q19 | 0 |
| BB28 |  | ACB |
| BQ28 | IF(H28=4, "1250", "1150")*G28 | 0 |
| B29 |  | RUBBER |
| C29 | (C12*2)+(C13*2) | 5800 |
| D29 |  | 0.2 |
| E29 | IF($J$8="",AT84,AT84*J8) | 1160 |
| G29 |  | (blank) |
| H29 |  | (blank) |
| I29 |  | (blank) |
| J29 |  | (blank) |
| K29 |  | (blank) |
| L29 |  | (blank) |
| M29 |  | (blank) |
| N29 |  | (blank) |
| O29 |  | (blank) |
| P29 |  | (blank) |
| Q29 |  | (blank) |
| R29 |  | (blank) |
| S29 |  | (blank) |
| T29 | Q29*G29 | 0 |
| U29 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R29*H29,IF($B$8=$BH$21,200*R29*H29,IF($B$8=$BH$22,200*R29*H29,IF($B$8=$BH$23,240*R29*H29,IF($B$8=$BH$24,300*R29*H29,IF($B$8=$BH$25,500*R29*H29,IF($B$8=$BH$26,(BQ29*R29*H29),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R29*H29,IF($B$8=$AS$16,200*R29*H29,IF($B$8=$AS$17,240*R29*H29,IF($B$8=$AS$18,240*R29*H29,IF($B$8=$AS$19,300*R29*H29,IF($B$8=$AS$20,500*R29*H29,IF($B$8=$AS$21,500*R29*H29,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R29*H29,IF($B$8=$BB$35,200*R29*H29,IF($B$8=$BB$36,240*R29*H29,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R29*H29,IF($G$5=$AW$33,240*R29*H29,IF($G$5=$AW$34,240*R29*H29,200*R29*H29))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R29*H29,IF($G$5=$AW$33,240*R29*H29,IF($G$5=$AW$34,240*R29*H29,600/2*R29*H29))),IF($B$8=$BB$39,600/2*R29*H29,IF($B$8=$BB$40,600/2*R29*H29,0))))))))))*G29 | 0 |
| V29 | S29*G29 | 0 |
| W29 | K29*G29 | 0 |
| X29 | T29+U29+V29 | 0 |
| Z29 |  | (blank) |
| AA29 | IF(G29="","",G29) | (blank) |
| AB29 | IF(I29="","",I29) | (blank) |
| AC29 | IF(H29=3,"3P",IF(H29=2,"2P",IF(H29=1,"1P",IF(H29=4,"4P","")))) | (blank) |
| AD29 | IF(AC29="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE29 | IF(AF29="","",IF(OR(AD29=$AW$32,AD29=$AW$33,AD29=$AW$34),N29,O29)) | (blank) |
| AF29 | IFERROR(IF(AG29="","",VLOOKUP(AG29,$M$45:$T$2693,8,FALSE)),AF28) | (blank) |
| AG29 | IF(M29="","",M29) | (blank) |
| BQ29 | IF(H29=4, "1250", "1150")*G29 | 0 |
| B30 |  | PAINT(in2) |
| C30 | C24 | 28944.318239999997 |
| D30 |  | 0.7 |
| E30 | IF($J$8="",D30*C30,D30*C30*J8) | 20261.022767999995 |
| G30 |  | (blank) |
| H30 |  | (blank) |
| I30 |  | (blank) |
| J30 |  | (blank) |
| K30 |  | (blank) |
| L30 |  | (blank) |
| M30 |  | (blank) |
| N30 |  | (blank) |
| O30 |  | (blank) |
| P30 |  | (blank) |
| Q30 |  | (blank) |
| R30 |  | (blank) |
| S30 |  | (blank) |
| T30 | Q30*G30 | 0 |
| U30 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R30*H30,IF($B$8=$BH$21,200*R30*H30,IF($B$8=$BH$22,200*R30*H30,IF($B$8=$BH$23,240*R30*H30,IF($B$8=$BH$24,300*R30*H30,IF($B$8=$BH$25,500*R30*H30,IF($B$8=$BH$26,(BQ30*R30*H30),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R30*H30,IF($B$8=$AS$16,200*R30*H30,IF($B$8=$AS$17,240*R30*H30,IF($B$8=$AS$18,240*R30*H30,IF($B$8=$AS$19,300*R30*H30,IF($B$8=$AS$20,500*R30*H30,IF($B$8=$AS$21,500*R30*H30,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R30*H30,IF($B$8=$BB$35,200*R30*H30,IF($B$8=$BB$36,240*R30*H30,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R30*H30,IF($G$5=$AW$33,240*R30*H30,IF($G$5=$AW$34,240*R30*H30,200*R30*H30))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R30*H30,IF($G$5=$AW$33,240*R30*H30,IF($G$5=$AW$34,240*R30*H30,600/2*R30*H30))),IF($B$8=$BB$39,600/2*R30*H30,IF($B$8=$BB$40,600/2*R30*H30,0))))))))))*G30 | 0 |
| V30 | S30*G30 | 0 |
| W30 | K30*G30 | 0 |
| X30 | T30+U30+V30 | 0 |
| Z30 |  | (blank) |
| AA30 | IF(G30="","",G30) | (blank) |
| AB30 | IF(I30="","",I30) | (blank) |
| AC30 | IF(H30=3,"3P",IF(H30=2,"2P",IF(H30=1,"1P",IF(H30=4,"4P","")))) | (blank) |
| AD30 | IF(AC30="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE30 | IF(AF30="","",IF(OR(AD30=$AW$32,AD30=$AW$33,AD30=$AW$34),N30,O30)) | (blank) |
| AF30 | IFERROR(IF(AG30="","",VLOOKUP(AG30,$M$45:$T$2693,8,FALSE)),AF29) | (blank) |
| AG30 | IF(M30="","",M30) | (blank) |
| BB30 |  | ATS COMPUTATIONS |
| BQ30 | IF(H30=4, "1250", "1150")*G30 | 0 |
| B31 |  | METERING |
| C31 |  | (blank) |
| D31 |  | (blank) |
| E31 | IF($D$25=$B$62,E68,) | 0 |
| G31 |  | (blank) |
| H31 |  | (blank) |
| I31 |  | (blank) |
| J31 |  | (blank) |
| K31 |  | (blank) |
| L31 |  | (blank) |
| M31 |  | (blank) |
| N31 |  | (blank) |
| O31 |  | (blank) |
| P31 |  | (blank) |
| Q31 |  | (blank) |
| R31 |  | (blank) |
| S31 |  | (blank) |
| T31 | Q31*G31 | 0 |
| U31 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R31*H31,IF($B$8=$BH$21,200*R31*H31,IF($B$8=$BH$22,200*R31*H31,IF($B$8=$BH$23,240*R31*H31,IF($B$8=$BH$24,300*R31*H31,IF($B$8=$BH$25,500*R31*H31,IF($B$8=$BH$26,(BQ31*R31*H31),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R31*H31,IF($B$8=$AS$16,200*R31*H31,IF($B$8=$AS$17,240*R31*H31,IF($B$8=$AS$18,240*R31*H31,IF($B$8=$AS$19,300*R31*H31,IF($B$8=$AS$20,500*R31*H31,IF($B$8=$AS$21,500*R31*H31,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R31*H31,IF($B$8=$BB$35,200*R31*H31,IF($B$8=$BB$36,240*R31*H31,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R31*H31,IF($G$5=$AW$33,240*R31*H31,IF($G$5=$AW$34,240*R31*H31,200*R31*H31))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R31*H31,IF($G$5=$AW$33,240*R31*H31,IF($G$5=$AW$34,240*R31*H31,600/2*R31*H31))),IF($B$8=$BB$39,600/2*R31*H31,IF($B$8=$BB$40,600/2*R31*H31,0))))))))))*G31 | 0 |
| V31 | S31*G31 | 0 |
| W31 | K31*G31 | 0 |
| X31 | T31+U31+V31 | 0 |
| Z31 |  | (blank) |
| AA31 | IF(G31="","",G31) | (blank) |
| AB31 | IF(I31="","",I31) | (blank) |
| AC31 | IF(H31=3,"3P",IF(H31=2,"2P",IF(H31=1,"1P",IF(H31=4,"4P","")))) | (blank) |
| AD31 | IF(AC31="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE31 | IF(AF31="","",IF(OR(AD31=$AW$32,AD31=$AW$33,AD31=$AW$34),N31,O31)) | (blank) |
| AF31 | IFERROR(IF(AG31="","",VLOOKUP(AG31,$M$45:$T$2693,8,FALSE)),AF30) | (blank) |
| AG31 | IF(M31="","",M31) | (blank) |
| BQ31 | IF(H31=4, "1250", "1150")*G31 | 0 |
| B32 |  | GROUND BUSBAR |
| C32 | IF($B$5=$AS$25,401,IF($B$5=$AS$26,$C$13,401)) | 401 |
| D32 | 0.5*R19 | 0 |
| E32 | D32*C32*J8 | 0 |
| G32 |  | (blank) |
| H32 |  | (blank) |
| I32 |  | (blank) |
| J32 |  | (blank) |
| K32 |  | (blank) |
| L32 |  | (blank) |
| M32 |  | (blank) |
| N32 |  | (blank) |
| O32 |  | (blank) |
| P32 |  | (blank) |
| Q32 |  | (blank) |
| R32 |  | (blank) |
| S32 |  | (blank) |
| T32 | Q32*G32 | 0 |
| U32 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R32*H32,IF($B$8=$BH$21,200*R32*H32,IF($B$8=$BH$22,200*R32*H32,IF($B$8=$BH$23,240*R32*H32,IF($B$8=$BH$24,300*R32*H32,IF($B$8=$BH$25,500*R32*H32,IF($B$8=$BH$26,(BQ32*R32*H32),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R32*H32,IF($B$8=$AS$16,200*R32*H32,IF($B$8=$AS$17,240*R32*H32,IF($B$8=$AS$18,240*R32*H32,IF($B$8=$AS$19,300*R32*H32,IF($B$8=$AS$20,500*R32*H32,IF($B$8=$AS$21,500*R32*H32,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R32*H32,IF($B$8=$BB$35,200*R32*H32,IF($B$8=$BB$36,240*R32*H32,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R32*H32,IF($G$5=$AW$33,240*R32*H32,IF($G$5=$AW$34,240*R32*H32,200*R32*H32))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R32*H32,IF($G$5=$AW$33,240*R32*H32,IF($G$5=$AW$34,240*R32*H32,600/2*R32*H32))),IF($B$8=$BB$39,600/2*R32*H32,IF($B$8=$BB$40,600/2*R32*H32,0))))))))))*G32 | 0 |
| V32 | S32*G32 | 0 |
| W32 | K32*G32 | 0 |
| X32 | T32+U32+V32 | 0 |
| Z32 |  | (blank) |
| AA32 | IF(G32="","",G32) | (blank) |
| AB32 | IF(I32="","",I32) | (blank) |
| AC32 | IF(H32=3,"3P",IF(H32=2,"2P",IF(H32=1,"1P",IF(H32=4,"4P","")))) | (blank) |
| AD32 | IF(AC32="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE32 | IF(AF32="","",IF(OR(AD32=$AW$32,AD32=$AW$33,AD32=$AW$34),N32,O32)) | (blank) |
| AF32 | IFERROR(IF(AG32="","",VLOOKUP(AG32,$M$45:$T$2693,8,FALSE)),AF31) | (blank) |
| AG32 | IF(M32="","",M32) | (blank) |
| AW32 |  | 220V |
| AX32 |  | ENCLOSURE AND BUSBAR |
| BQ32 | IF(H32=4, "1250", "1150")*G32 | 0 |
| B33 |  | NEUTRAL BUSBAR |
| C33 | IF($B$5=$AS$27,IF($B$8=$BH$26,$BJ$27,C12),IF($B$5=$AS$28,C12/6,C12)) | 2100 |
| D33 | R19 | 0 |
| E33 | IF(OR($G$5=$AW$35,$G$5=$AW$36,$G$5=$AW$37),D33*C33,0)*J8 | 0 |
| G33 |  | (blank) |
| H33 |  | (blank) |
| I33 |  | (blank) |
| J33 |  | (blank) |
| K33 |  | (blank) |
| L33 |  | (blank) |
| M33 |  | (blank) |
| N33 |  | (blank) |
| O33 |  | (blank) |
| P33 |  | (blank) |
| Q33 |  | (blank) |
| R33 |  | (blank) |
| S33 |  | (blank) |
| T33 | Q33*G33 | 0 |
| U33 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R33*H33,IF($B$8=$BH$21,200*R33*H33,IF($B$8=$BH$22,200*R33*H33,IF($B$8=$BH$23,240*R33*H33,IF($B$8=$BH$24,300*R33*H33,IF($B$8=$BH$25,500*R33*H33,IF($B$8=$BH$26,(BQ33*R33*H33),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R33*H33,IF($B$8=$AS$16,200*R33*H33,IF($B$8=$AS$17,240*R33*H33,IF($B$8=$AS$18,240*R33*H33,IF($B$8=$AS$19,300*R33*H33,IF($B$8=$AS$20,500*R33*H33,IF($B$8=$AS$21,500*R33*H33,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R33*H33,IF($B$8=$BB$35,200*R33*H33,IF($B$8=$BB$36,240*R33*H33,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R33*H33,IF($G$5=$AW$33,240*R33*H33,IF($G$5=$AW$34,240*R33*H33,200*R33*H33))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R33*H33,IF($G$5=$AW$33,240*R33*H33,IF($G$5=$AW$34,240*R33*H33,600/2*R33*H33))),IF($B$8=$BB$39,600/2*R33*H33,IF($B$8=$BB$40,600/2*R33*H33,0))))))))))*G33 | 0 |
| V33 | S33*G33 | 0 |
| W33 | K33*G33 | 0 |
| X33 | T33+U33+V33 | 0 |
| Z33 |  | (blank) |
| AA33 | IF(G33="","",G33) | (blank) |
| AB33 | IF(I33="","",I33) | (blank) |
| AC33 | IF(H33=3,"3P",IF(H33=2,"2P",IF(H33=1,"1P",IF(H33=4,"4P","")))) | (blank) |
| AD33 | IF(AC33="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE33 | IF(AF33="","",IF(OR(AD33=$AW$32,AD33=$AW$33,AD33=$AW$34),N33,O33)) | (blank) |
| AF33 | IFERROR(IF(AG33="","",VLOOKUP(AG33,$M$45:$T$2693,8,FALSE)),AF32) | (blank) |
| AG33 | IF(M33="","",M33) | (blank) |
| AW33 |  | 230V |
| AX33 |  | ENCLOSURE, BUSBAR AND LUGS |
| BB33 |  | RATING |
| BC33 |  | CAT. # |
| BD33 |  | PRICE 220V |
| BE33 |  | PRICE 480V |
| BF33 |  | ENCLOSURE SIZE |
| BG33 |  | MAIN BUSBAR |
| BH33 |  | H |
| BI33 |  | W |
| BJ33 |  | D |
| BK33 |  | COST OF LABOR |
| BL33 |  | MARK UP230V |
| BM33 |  | MARK UP400V |
| BN33 |  | BUSBAR 230V |
| BO33 |  | BUSBAR 400V |
| BQ33 | IF(H33=4, "1250", "1150")*G33 | 0 |
| B34 |  | Common Busbar |
| C34 | IF(J8=1,0,((1000*J8)-1000)) | 0 |
| D34 | R19*H19 | 0 |
| E34 | D34*C34 | 0 |
| G34 |  | (blank) |
| H34 |  | (blank) |
| I34 |  | (blank) |
| J34 |  | (blank) |
| K34 |  | (blank) |
| L34 |  | (blank) |
| M34 |  | (blank) |
| N34 |  | (blank) |
| O34 |  | (blank) |
| P34 |  | (blank) |
| Q34 |  | (blank) |
| R34 |  | (blank) |
| S34 |  | (blank) |
| T34 | Q34*G34 | 0 |
| U34 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R34*H34,IF($B$8=$BH$21,200*R34*H34,IF($B$8=$BH$22,200*R34*H34,IF($B$8=$BH$23,240*R34*H34,IF($B$8=$BH$24,300*R34*H34,IF($B$8=$BH$25,500*R34*H34,IF($B$8=$BH$26,(BQ34*R34*H34),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R34*H34,IF($B$8=$AS$16,200*R34*H34,IF($B$8=$AS$17,240*R34*H34,IF($B$8=$AS$18,240*R34*H34,IF($B$8=$AS$19,300*R34*H34,IF($B$8=$AS$20,500*R34*H34,IF($B$8=$AS$21,500*R34*H34,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R34*H34,IF($B$8=$BB$35,200*R34*H34,IF($B$8=$BB$36,240*R34*H34,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R34*H34,IF($G$5=$AW$33,240*R34*H34,IF($G$5=$AW$34,240*R34*H34,200*R34*H34))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R34*H34,IF($G$5=$AW$33,240*R34*H34,IF($G$5=$AW$34,240*R34*H34,600/2*R34*H34))),IF($B$8=$BB$39,600/2*R34*H34,IF($B$8=$BB$40,600/2*R34*H34,0))))))))))*G34 | 0 |
| V34 | S34*G34 | 0 |
| W34 | K34*G34 | 0 |
| X34 | T34+U34+V34 | 0 |
| Z34 |  | (blank) |
| AA34 | IF(G34="","",G34) | (blank) |
| AB34 | IF(I34="","",I34) | (blank) |
| AC34 | IF(H34=3,"3P",IF(H34=2,"2P",IF(H34=1,"1P",IF(H34=4,"4P","")))) | (blank) |
| AD34 | IF(AC34="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE34 | IF(AF34="","",IF(OR(AD34=$AW$32,AD34=$AW$33,AD34=$AW$34),N34,O34)) | (blank) |
| AF34 | IFERROR(IF(AG34="","",VLOOKUP(AG34,$M$45:$T$2693,8,FALSE)),AF33) | (blank) |
| AG34 | IF(M34="","",M34) | (blank) |
| AW34 |  | 240V |
| AX34 |  | BREAKER, BUSBAR & LUGS |
| BB34 |  | 20A-100A |
| BC34 |  | EZD |
| BD34 |  | 26500 |
| BE34 |  | 33000 |
| BF34 |  | 23" X 20" X 12" |
| BG34 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BH34 | SUM(W21:W38)/2+290 | 290 |
| BI34 |  | 510 |
| BJ34 |  | 310 |
| BK34 | 0.4*(E48+E47) | 22546.567205560656 |
| BL34 | 0.2*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BM34 | 0.2*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BN34 | 150*R21*H21*G21 | 0 |
| BO34 | 150*R21*H21*G21 | 0 |
| BQ34 | IF(H34=4, "1250", "1150")*G34 | 0 |
| B35 |  | Extended Busbar |
| C35 |  | 1500 |
| D35 | R19 | 0 |
| E35 | IF(OR($B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),D35*C35,0)*J8 | 0 |
| G35 |  | (blank) |
| H35 |  | (blank) |
| I35 |  | (blank) |
| J35 |  | (blank) |
| K35 |  | (blank) |
| L35 |  | (blank) |
| M35 |  | (blank) |
| N35 |  | (blank) |
| O35 |  | (blank) |
| P35 |  | (blank) |
| Q35 |  | (blank) |
| R35 |  | (blank) |
| S35 |  | (blank) |
| T35 | Q35*G35 | 0 |
| U35 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R35*H35,IF($B$8=$BH$21,200*R35*H35,IF($B$8=$BH$22,200*R35*H35,IF($B$8=$BH$23,240*R35*H35,IF($B$8=$BH$24,300*R35*H35,IF($B$8=$BH$25,500*R35*H35,IF($B$8=$BH$26,(BQ35*R35*H35),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R35*H35,IF($B$8=$AS$16,200*R35*H35,IF($B$8=$AS$17,240*R35*H35,IF($B$8=$AS$18,240*R35*H35,IF($B$8=$AS$19,300*R35*H35,IF($B$8=$AS$20,500*R35*H35,IF($B$8=$AS$21,500*R35*H35,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R35*H35,IF($B$8=$BB$35,200*R35*H35,IF($B$8=$BB$36,240*R35*H35,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R35*H35,IF($G$5=$AW$33,240*R35*H35,IF($G$5=$AW$34,240*R35*H35,200*R35*H35))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R35*H35,IF($G$5=$AW$33,240*R35*H35,IF($G$5=$AW$34,240*R35*H35,600/2*R35*H35))),IF($B$8=$BB$39,600/2*R35*H35,IF($B$8=$BB$40,600/2*R35*H35,0))))))))))*G35 | 0 |
| V35 | S35*G35 | 0 |
| W35 | K35*G35 | 0 |
| X35 | T35+U35+V35 | 0 |
| Z35 |  | (blank) |
| AA35 | IF(G35="","",G35) | (blank) |
| AB35 | IF(I35="","",I35) | (blank) |
| AC35 | IF(H35=3,"3P",IF(H35=2,"2P",IF(H35=1,"1P",IF(H35=4,"4P","")))) | (blank) |
| AD35 | IF(AC35="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE35 | IF(AF35="","",IF(OR(AD35=$AW$32,AD35=$AW$33,AD35=$AW$34),N35,O35)) | (blank) |
| AF35 | IFERROR(IF(AG35="","",VLOOKUP(AG35,$M$45:$T$2693,8,FALSE)),AF34) | (blank) |
| AG35 | IF(M35="","",M35) | (blank) |
| AW35 |  | 380V |
| BB35 |  | 125A-250A |
| BC35 |  | EZD, FEV |
| BD35 |  | 27650 |
| BE35 |  | 34500 |
| BF35 |  | 23" X 20" X 12" |
| BG35 | H19*(500+SUM(W21:W38)/2)*R19 | 0 |
| BH35 | SUM(W21:W38)/2+820 | 820 |
| BI35 |  | 590 |
| BJ35 |  | 360 |
| BK35 | 0.4*(E48+E47) | 22546.567205560656 |
| BL35 | 0.15*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BM35 | 0.2*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BN35 | 200*R21*H21*G21 | 0 |
| BO35 | 200*R21*H21*G21 | 0 |
| BQ35 | IF(H35=4, "1250", "1150")*G35 | 0 |
| B36 |  | Common Busbar 1500A |
| C36 |  | 1500 |
| D36 | R19 | 0 |
| E36 | IF(OR($B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),D36*C36,0)*J8 | 0 |
| G36 |  | (blank) |
| H36 |  | (blank) |
| I36 |  | (blank) |
| J36 |  | (blank) |
| K36 |  | (blank) |
| L36 |  | (blank) |
| M36 |  | (blank) |
| N36 |  | (blank) |
| O36 |  | (blank) |
| P36 |  | (blank) |
| Q36 |  | (blank) |
| R36 |  | (blank) |
| S36 |  | (blank) |
| T36 | Q36*G36 | 0 |
| U36 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R36*H36,IF($B$8=$BH$21,200*R36*H36,IF($B$8=$BH$22,200*R36*H36,IF($B$8=$BH$23,240*R36*H36,IF($B$8=$BH$24,300*R36*H36,IF($B$8=$BH$25,500*R36*H36,IF($B$8=$BH$26,(BQ36*R36*H36),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R36*H36,IF($B$8=$AS$16,200*R36*H36,IF($B$8=$AS$17,240*R36*H36,IF($B$8=$AS$18,240*R36*H36,IF($B$8=$AS$19,300*R36*H36,IF($B$8=$AS$20,500*R36*H36,IF($B$8=$AS$21,500*R36*H36,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R36*H36,IF($B$8=$BB$35,200*R36*H36,IF($B$8=$BB$36,240*R36*H36,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R36*H36,IF($G$5=$AW$33,240*R36*H36,IF($G$5=$AW$34,240*R36*H36,200*R36*H36))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R36*H36,IF($G$5=$AW$33,240*R36*H36,IF($G$5=$AW$34,240*R36*H36,600/2*R36*H36))),IF($B$8=$BB$39,600/2*R36*H36,IF($B$8=$BB$40,600/2*R36*H36,0))))))))))*G36 | 0 |
| V36 | S36*G36 | 0 |
| W36 | K36*G36 | 0 |
| X36 | T36+U36+V36 | 0 |
| Z36 |  | (blank) |
| AA36 | IF(G36="","",G36) | (blank) |
| AB36 | IF(I36="","",I36) | (blank) |
| AC36 | IF(H36=3,"3P",IF(H36=2,"2P",IF(H36=1,"1P",IF(H36=4,"4P","")))) | (blank) |
| AD36 | IF(AC36="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE36 | IF(AF36="","",IF(OR(AD36=$AW$32,AD36=$AW$33,AD36=$AW$34),N36,O36)) | (blank) |
| AF36 | IFERROR(IF(AG36="","",VLOOKUP(AG36,$M$45:$T$2693,8,FALSE)),AF35) | (blank) |
| AG36 | IF(M36="","",M36) | (blank) |
| AW36 |  | 400V |
| BB36 |  | 300A-400A |
| BC36 |  | NBD, THJK |
| BD36 |  | 53365 |
| BE36 |  | 59365 |
| BF36 |  | 38" X 28" X 15" |
| BG36 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BH36 | SUM(W21:W38)/2+970 | 970 |
| BI36 |  | 710 |
| BJ36 |  | 380 |
| BK36 | 0.4*(E48+E47) | 22546.567205560656 |
| BL36 | 0.2*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BM36 | 0.2*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BN36 | 240*R21*H21*G21 | 0 |
| BO36 | 240*R21*H21*G21 | 0 |
| BQ36 | IF(H36=4, "1250", "1150")*G36 | 0 |
| B37 |  | C-CHANNEL BASE |
| C37 | ((C13+C14)*2)*J8 | 4000 |
| D37 | 1500/6000 | 0.25 |
| E37 | D37*C37 | 1000 |
| G37 |  | (blank) |
| H37 |  | (blank) |
| I37 |  | (blank) |
| J37 |  | (blank) |
| K37 |  | (blank) |
| L37 |  | (blank) |
| M37 |  | (blank) |
| N37 |  | (blank) |
| O37 |  | (blank) |
| P37 |  | (blank) |
| Q37 |  | (blank) |
| R37 |  | (blank) |
| S37 |  | (blank) |
| T37 | Q37*G37 | 0 |
| U37 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R37*H37,IF($B$8=$BH$21,200*R37*H37,IF($B$8=$BH$22,200*R37*H37,IF($B$8=$BH$23,240*R37*H37,IF($B$8=$BH$24,300*R37*H37,IF($B$8=$BH$25,500*R37*H37,IF($B$8=$BH$26,(BQ37*R37*H37),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R37*H37,IF($B$8=$AS$16,200*R37*H37,IF($B$8=$AS$17,240*R37*H37,IF($B$8=$AS$18,240*R37*H37,IF($B$8=$AS$19,300*R37*H37,IF($B$8=$AS$20,500*R37*H37,IF($B$8=$AS$21,500*R37*H37,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R37*H37,IF($B$8=$BB$35,200*R37*H37,IF($B$8=$BB$36,240*R37*H37,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R37*H37,IF($G$5=$AW$33,240*R37*H37,IF($G$5=$AW$34,240*R37*H37,200*R37*H37))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R37*H37,IF($G$5=$AW$33,240*R37*H37,IF($G$5=$AW$34,240*R37*H37,600/2*R37*H37))),IF($B$8=$BB$39,600/2*R37*H37,IF($B$8=$BB$40,600/2*R37*H37,0))))))))))*G37 | 0 |
| V37 | S37*G37 | 0 |
| W37 | K37*G37 | 0 |
| X37 | T37+U37+V37 | 0 |
| Z37 |  | (blank) |
| AA37 | IF(G37="","",G37) | (blank) |
| AB37 | IF(I37="","",I37) | (blank) |
| AC37 | IF(H37=3,"3P",IF(H37=2,"2P",IF(H37=1,"1P",IF(H37=4,"4P","")))) | (blank) |
| AD37 | IF(AC37="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE37 | IF(AF37="","",IF(OR(AD37=$AW$32,AD37=$AW$33,AD37=$AW$34),N37,O37)) | (blank) |
| AF37 | IFERROR(IF(AG37="","",VLOOKUP(AG37,$M$45:$T$2693,8,FALSE)),AF36) | (blank) |
| AG37 | IF(M37="","",M37) | (blank) |
| AW37 |  | 415V |
| BB37 |  | 500A-600A |
| BC37 |  | NBD, THJK |
| BD37 |  | 53365 |
| BE37 |  | 59365 |
| BF37 |  | 38" X 28" X 15" |
| BG37 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BH37 | SUM(W21:W38)/2+970 | 970 |
| BI37 |  | 710 |
| BJ37 |  | 380 |
| BK37 | 0.4*(E48+E47) | 22546.567205560656 |
| BL37 | 0.2*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BM37 | 0.15*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BN37 | 240*R21*H21*G21 | 0 |
| BO37 | 200*R21*H21*G21 | 0 |
| BQ37 | IF(H37=4, "1250", "1150")*G37 | 0 |
| B38 |  | SHANK BOLT & NUTS ( 3/8 ) |
| C38 |  | 150 |
| D38 |  | 4 |
| E38 | D38*C38 | 600 |
| G38 |  | (blank) |
| H38 |  | (blank) |
| I38 |  | (blank) |
| J38 |  | (blank) |
| K38 |  | (blank) |
| L38 |  | (blank) |
| M38 |  | (blank) |
| N38 |  | (blank) |
| O38 |  | (blank) |
| P38 |  | (blank) |
| Q38 |  | (blank) |
| R38 |  | (blank) |
| S38 |  | (blank) |
| T38 | Q38*G38 | 0 |
| U38 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R38*H38,IF($B$8=$BH$21,200*R38*H38,IF($B$8=$BH$22,200*R38*H38,IF($B$8=$BH$23,240*R38*H38,IF($B$8=$BH$24,300*R38*H38,IF($B$8=$BH$25,500*R38*H38,IF($B$8=$BH$26,(BQ38*R38*H38),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R38*H38,IF($B$8=$AS$16,200*R38*H38,IF($B$8=$AS$17,240*R38*H38,IF($B$8=$AS$18,240*R38*H38,IF($B$8=$AS$19,300*R38*H38,IF($B$8=$AS$20,500*R38*H38,IF($B$8=$AS$21,500*R38*H38,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R38*H38,IF($B$8=$BB$35,200*R38*H38,IF($B$8=$BB$36,240*R38*H38,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R38*H38,IF($G$5=$AW$33,240*R38*H38,IF($G$5=$AW$34,240*R38*H38,200*R38*H38))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R38*H38,IF($G$5=$AW$33,240*R38*H38,IF($G$5=$AW$34,240*R38*H38,600/2*R38*H38))),IF($B$8=$BB$39,600/2*R38*H38,IF($B$8=$BB$40,600/2*R38*H38,0))))))))))*G38 | 0 |
| V38 | S38*G38 | 0 |
| W38 | K38*G38 | 0 |
| X38 | T38+U38+V38 | 0 |
| Z38 |  | (blank) |
| AA38 | IF(G38="","",G38) | (blank) |
| AB38 | IF(I38="","",I38) | (blank) |
| AC38 | IF(H38=3,"3P",IF(H38=2,"2P",IF(H38=1,"1P",IF(H38=4,"4P","")))) | (blank) |
| AD38 | IF(AC38="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 230V |
| AE38 | IF(AF38="","",IF(OR(AD38=$AW$32,AD38=$AW$33,AD38=$AW$34),N38,O38)) | (blank) |
| AF38 | IFERROR(IF(AG38="","",VLOOKUP(AG38,$M$45:$T$2693,8,FALSE)),AF37) | (blank) |
| AG38 | IF(M38="","",M38) | (blank) |
| AQ38 |  | Price/3M |
| AR38 |  | BUS PLY |
| AS38 |  | CB Size(Amps) |
| AT38 |  | Supplier |
| AW38 |  | 440V |
| BB38 |  | 800A |
| BC38 |  | MAL, NS, THKMA |
| BD38 |  | 65293 |
| BE38 |  | 70875 |
| BF38 |  | 62" X 38" X 18" |
| BG38 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BH38 | SUM(W21:W38)/2+1580 | 1580 |
| BI38 |  | 970 |
| BJ38 |  | 800 |
| BK38 | 0.28*(E48+E47) | 15782.59704389246 |
| BL38 | 0.15*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BM38 | 0.2*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BN38 | 240*R21*H21*G21 | 0 |
| BO38 | 600/2*R21*H21*G21 | 0 |
| BQ38 | IF(H38=4, "1250", "1150")*G38 | 0 |
| B39 |  | Cutting & Punching |
| C39 |  | 500 |
| D39 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),5,10) | 10 |
| E39 | IF($J$8="",D39*C39,D39*C39*$J$8) | 5000 |
| AQ39 | 266*1.1 | 292.6 |
| AR39 |  | 1 |
| AS39 |  | 15, 20, 30 |
| AT39 |  | local |
| AW39 |  | 460V |
| BB39 |  | 1000A-1600A |
| BC39 |  | MAL, NS, THKMA |
| BD39 |  | 65293 |
| BE39 |  | 70875 |
| BF39 |  | 72" X 38" X 25" |
| BG39 | H19*(1000+SUM(W21:W38)/2)*R19 | 0 |
| BH39 | SUM(W21:W38)/2+1830 | 1830 |
| BI39 |  | 970 |
| BJ39 |  | 1000 |
| BK39 | 0.28*(E48+E47) | 15782.59704389246 |
| BL39 | 0.15*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BM39 | 0.2*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BN39 | 600/2*R21*H21*G21 | 0 |
| BO39 | 600/2*R21*H21*G21 | 0 |
| B40 |  | Bending(pts) |
| C40 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),10,IF($B$8=BB41,(40*4)*J8,IF(OR($B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26),50,IF($B$5=$AS$26,50,21)))) | 21 |
| D40 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),5,10) | 10 |
| E40 | IF($J$8="",D40*C40,D40*C40*$J$8) | 210 |
| AQ40 | 1.1*293 | 322.3 |
| AR40 |  | 1 |
| AS40 |  | 15, 20, 31 |
| AT40 |  | local |
| AW40 |  | 480V |
| BB40 |  | 2000A-3200A |
| BC40 |  | SQ.D. NS |
| BD40 | 4725+110000 | 114725 |
| BE40 | 4725+116000 | 120725 |
| BF40 |  | 80" X 40" X 48" |
| BG40 | H19*(1200+SUM(W21:W38)/2)*R19 | 0 |
| BH40 | SUM(W21:W38)/2+2100 | 2100 |
| BI40 |  | 1000 |
| BJ40 |  | 1200 |
| BK40 | 0.28*(E48+E47) | 15782.59704389246 |
| BL40 | 0.15*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BM40 | 0.2*E47+0.15*(E49+E50+E48) | 8454.962702085246 |
| BN40 | IF($G$21="1",((500*R21*H21)+(1200*R19*H21)*1),(500*R21*H21)+(1200*R19*H21)*1)+(600/2*R21*H21*(G21-1)) | 0 |
| BO40 | IF($G$21="1",((500*R21*H21)+(1200*R19*H21)*1),(500*R21*H21)+(1200*R19*H21)*1)+(600/2*R21*H21*(G21-1)) | 0 |
| B41 |  | Others |
| C41 |  | 1 |
| D41 | 0.15*(E32)+0.02*(E26) | 393.20320075248594 |
| E41 | IF($J$8="",D41*C41,D41*C41) | 393.20320075248594 |
| AQ41 | 1.1*320 | 352 |
| AR41 |  | 1 |
| AS41 |  | 15, 20, 32 |
| AT41 |  | local |
| AW41 |  | 600V |
| BB41 |  | ACB |
| BG41 | H19*(1300)*R19 | 0 |
| BH41 |  | 2100 |
| BI41 | 250+K19+250 | 500 |
| BJ41 | L19+400+700 | 1100 |
| BK41 | 0.35*(E48+E51+E52) | 276715.7463048656 |
| BL41 | 0.15*(E49+E50+E48+E51+E52) | 118592.46270208525 |
| BM41 | 0.15*(E49+E50+E48+E51+E52) | 118592.46270208525 |
| BN41 | U39 | 0 |
| BO41 | (BQ21*R21*H21)+(1200*R19*H21) | 0 |
| B42 |  | Door Handle |
| C42 |  | 8 |
| D42 | IF(OR($B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58,),400,250) | 250 |
| E42 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,D42*C42) | 2000 |
| AQ42 | 1.1*347 | 381.70000000000005 |
| AR42 |  | 1 |
| AS42 |  | 15,20,30,40 |
| AT42 |  | local |
| B43 |  | Nameplate |
| C43 |  | 1 |
| D43 |  | 150 |
| E43 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,IF($J$8="",D43*C43,D43*C43*$J$8)) | 150 |
| AQ43 | 1.1*373 | 410.3 |
| AR43 |  | 1 |
| AS43 |  | 15,20,30,40 |
| AT43 |  | local |
| B44 |  | hinges |
| C44 |  | 10 |
| D44 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),200,80) | 200 |
| E44 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,IF($J$8="",D44*C44,D44*C44*$J$8)) | 2000 |
| AQ44 | AN44*3000 | 423.54476999999997 |
| AR44 |  | 1 |
| AS44 |  | 15,20,30,40 |
| AT44 |  | korea |
| B45 |  | contingencies (mtls) |
| C45 |  | 1 |
| D45 | 0.2*E26 | 3932.0320075248596 |
| E45 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),D45*C45,0) | 3932.0320075248596 |
| AQ45 | AN45*3000 | 508.25372400000003 |
| AR45 |  | 1 |
| AS45 |  | 50 |
| AT45 |  | korea |
| B46 |  | SUB TOTAL |
| C46 |  | (blank) |
| D46 |  | (blank) |
| E46 | SUM(E29:E45) | 36706.25797627734 |
| AQ46 | AN46*3000 | 705.90795 |
| AR46 |  | 1 |
| AS46 |  | 60, 70, 75 |
| AT46 |  | korea |
| BB46 |  | CURRET TRANSFORMER |
| BC46 |  | PRICE |
| BE46 |  | ECB COMPUTATIONS |
| B47 |  | METALCLAD FRAME |
| C47 |  | (blank) |
| D47 |  | (blank) |
| E47 | IF($B$5=$AS$26,IF($G$5=$AW$32,VLOOKUP($B$8,$BB$34:$BF$41,3,FALSE),IF($G$5=$AW$33,VLOOKUP($B$8,$BB$34:$BF$41,3,FALSE),IF($G$5=$AW$34,VLOOKUP($B$8,$BB$34:$BF$41,3,FALSE),VLOOKUP($B$8,$BB$34:$BF$41,4,FALSE)))),0) | 0 |
| AQ47 | AN47*3000 | 847.0895399999999 |
| AR47 |  | 1 |
| AS47 |  | 100 |
| AT47 |  | korea |
| BB47 |  | CT 10/5A |
| BC47 |  | 560 |
| B48 |  | ENCLOSURE |
| C48 |  | (blank) |
| D48 |  | (blank) |
| E48 | IF($G$2=$AX$34,0,E46+E26) | 56366.41801390164 |
| AQ48 | AN48*3000 | 1270.6343100000001 |
| AR48 |  | 1 |
| AS48 |  | 100, 125 |
| AT48 |  | korea |
| BB48 |  | CT 15/5A |
| BC48 |  | 560 |
| B49 |  | CIRCUIT BREAKER |
| C49 |  | (blank) |
| D49 |  | (blank) |
| E49 | IF(OR($G$2=$AX$32,$G$2=$AX$33),$T$39*0.01,T39) | 0 |
| AQ49 | AN49*3000 | 1411.8159 |
| AR49 |  | 1 |
| AS49 |  | 150 |
| AT49 |  | korea |
| BB49 |  | CT 20/5A |
| BC49 |  | 560 |
| BE49 |  | RATING |
| BF49 |  | MAIN BUSBAR |
| BG49 |  | H |
| BH49 |  | W |
| BI49 |  | D |
| BJ49 |  | COST OF LABOR |
| BK49 |  | MARK UP |
| B50 |  | LUGS |
| C50 |  | (blank) |
| D50 |  | (blank) |
| E50 | IF($G$2=$AX$32,0,IF($B$5=$AS$28,V39*2,V39)) | 0 |
| AQ50 | AN50*3000 | 1694.1790799999999 |
| AR50 |  | 1 |
| AS50 |  | 175 |
| AT50 |  | korea |
| BB50 |  | CT 25/5A |
| BC50 |  | 560 |
| BE50 |  | 20A-100A SWING TYPE |
| BF50 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG50 | 100+J19+120 | 220 |
| BH50 | 90*2+K19 | 180 |
| BI50 | L19+50+40 | 90 |
| BJ50 | 0.4*(E51+E48) | 22546.567205560656 |
| BK50 | 0.15*E48+0.15*(E49+E50+E51) | 8454.962702085246 |
| B51 |  | BUSBAR |
| C51 |  | (blank) |
| D51 |  | (blank) |
| E51 | IF($B$5=$AS$28,0,U39) | 0 |
| AQ51 | AN51*3000 | 2117.7238500000003 |
| AR51 |  | 1 |
| AS51 |  | 200, 225 |
| AT51 |  | korea |
| BB51 |  | CT 30/5A |
| BC51 |  | 560 |
| BE51 |  | 20A-100A HINGED TYPE |
| BF51 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG51 | 100+J19+120 | 220 |
| BH51 | 90*2+K19 | 180 |
| BI51 | L19+50+40 | 90 |
| BJ51 | 0.4*(E51+E48) | 22546.567205560656 |
| BK51 | 0.15*E48+0.15*(E49+E50+E51) | 8454.962702085246 |
| B52 |  | SYNCHRO ACCESSORIES |
| C52 |  | (blank) |
| D52 |  | (blank) |
| E52 | (E106+E73)*1.25 | 734250 |
| AQ52 | AN52*3000 | 2823.6318 |
| AR52 |  | 1 |
| AS52 |  | 300 |
| AT52 |  | korea |
| BB52 |  | CT 50/5A |
| BC52 |  | 560 |
| BE52 |  | 125A-250A SWING TYPE |
| BF52 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG52 | 150+J19+150 | 300 |
| BH52 | 120*2+K19 | 240 |
| BI52 | L19+40+55 | 95 |
| BJ52 | 0.4*(E51+E48) | 22546.567205560656 |
| BK52 | 0.15*E48+0.15*(E49+E50+E51) | 8454.962702085246 |
| B53 |  | COST COMPUTATION: |
| C53 |  | (blank) |
| D53 |  | (blank) |
| E53 |  | (blank) |
| AQ53 | AN53*3000 | 3388.3581599999998 |
| AR53 |  | 1 |
| AS53 |  | 350 |
| AT53 |  | korea |
| BB53 |  | CT 75/5A |
| BC53 |  | 560 |
| BE53 |  | 300A-400A |
| BF53 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG53 | 300*2+J19 | 600 |
| BH53 | 220*2+K19 | 440 |
| BI53 | L19+30+55+20 | 105 |
| BJ53 | 0.4*(E51+E48) | 22546.567205560656 |
| BK53 | 0.15*E48+0.15*(E49+E50+E51) | 8454.962702085246 |
| B54 |  | GRAND TOTAL |
| C54 |  | (blank) |
| D54 |  | (blank) |
| E54 | E48+E49+E50+E51+E47+E52 | 790616.4180139017 |
| AQ54 | AN54*3000 | 3529.53975 |
| AR54 |  | 1 |
| AS54 |  | 350 |
| AT54 |  | korea |
| BB54 |  | CT 100/5A |
| BC54 |  | 560 |
| BE54 |  | 500A-630A |
| BF54 | H19*(150+SUM(W21:W38)/2)*R19 | 0 |
| BG54 | 350*2+J19 | 700 |
| BH54 | 250*2+K19 | 500 |
| BI54 | L19+50+55+20 | 125 |
| BJ54 | 0.4*(E51+E48) | 22546.567205560656 |
| BK54 | 0.15*E48+0.15*(E49+E50+E51) | 8454.962702085246 |
| B55 |  | Cost of labor |
| C55 |  | (blank) |
| D55 |  | (blank) |
| E55 | (E48+E51)*0.4 | 22546.567205560656 |
| AQ55 | AN55*3000 | 4235.447700000001 |
| AR55 |  | 1 |
| AS55 |  | 400 |
| AT55 |  | korea |
| BB55 |  | CT 150/5A |
| BC55 |  | 560 |
| BE55 |  | 800A-1600A |
| BF55 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG55 | 500*2+J19 | 1000 |
| BH55 | 300+J21*2+K19+300 | 600 |
| BI55 | L19+60+150 | 210 |
| BJ55 | 0.28*(E51+E48) | 15782.59704389246 |
| BK55 | 0.15*E48+0.15*(E49+E50+E51) | 8454.962702085246 |
| B56 |  | MARK UP |
| C56 |  | (blank) |
| D56 |  | (blank) |
| E56 | (E48+E49+E50+E51)*0.2 | 11273.283602780328 |
| AQ56 | AN56*3000 | 5647.2636 |
| AR56 |  | 1 |
| AS56 |  | 500, 600 |
| AT56 |  | korea |
| BB56 |  | CT 200/5A |
| BC56 |  | 560 |
| BE56 |  | 800A-1600A FREE STANDING |
| BF56 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG56 | 800*2+J19 | 1600 |
| BH56 | 300+J21*2+K19+300 | 600 |
| BI56 | L19+100+600 | 700 |
| BJ56 | 0.28*(E51+E48) | 15782.59704389246 |
| BK56 | 0.15*E48+0.15*(E49+E50+E51) | 8454.962702085246 |
| B57 |  | TOTAL |
| C57 |  | (blank) |
| D57 |  | (blank) |
| E57 | SUM(E54:E56) | 824436.2688222426 |
| AQ57 | AN57*3000 | 7059.0795 |
| AR57 |  | 1 |
| AS57 |  | 700 |
| AT57 |  | korea |
| BB57 |  | CT 250/5A |
| BC57 |  | 560 |
| BE57 |  | 2000A-3200A FREE STANDING |
| BF57 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG57 | 900*2+J19 | 1800 |
| BH57 | 300*2+K19 | 600 |
| BI57 | L19+300+700 | 1000 |
| BJ57 | 0.28*(E51+E48) | 15782.59704389246 |
| BK57 | 0.15*E48+0.15*(E49+E50+E51) | 8454.962702085246 |
| B58 |  | Commission 5% + 1% |
| C58 |  | (blank) |
| D58 |  | (blank) |
| E58 | E59-E57 | 52623.591626951704 |
| AQ58 | AN58*3000 | 10165.074480000001 |
| AR58 |  | 1 |
| AS58 |  | 800, 1000 |
| AT58 |  | korea |
| BB58 |  | CT 300/5A |
| BC58 |  | 630 |
| BE58 |  | 4000A-6300A FREE STANDING |
| BF58 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG58 | 900*2+J19 | 1800 |
| BH58 | 300*2+K19+300 | 900 |
| BI58 | L19+250+700 | 950 |
| BJ58 | 0.28*(E51+E48) | 15782.59704389246 |
| BK58 | 0.15*E48+0.15*(E49+E50+E51) | 8454.962702085246 |
| B59 |  | SUB-TOTAL |
| C59 |  | (blank) |
| D59 |  | (blank) |
| E59 | E57/0.94 | 877059.8604491943 |
| AQ59 | AN59*3000 | 10588.619249999998 |
| AR59 |  | 1 |
| AS59 |  | 1000 |
| AT59 |  | korea |
| BB59 |  | CT 400/5A |
| BC59 |  | 750 |
| AQ60 | AN60*3000 | 11294.5272 |
| AR60 |  | 1 |
| AS60 |  | 1200 |
| AT60 |  | korea |
| BB60 |  | CT 500/5A |
| BC60 |  | 785 |
| B61 |  | (blank) |
| C61 |  | (blank) |
| D61 |  | (blank) |
| E61 |  | (blank) |
| AQ61 | AN61*3000 | 14118.159 |
| AR61 |  | 1 |
| AS61 |  | 1500, 1600 |
| AT61 |  | korea |
| BB61 |  | CT 600/5A |
| BC61 |  | 900 |
| B62 |  | METERING |
| C62 |  | QTY |
| D62 |  | UNIT |
| E62 |  | TOTAL |
| AQ62 | AN62*3000 | 17647.69875 |
| AR62 |  | 1 |
| AS62 |  | 1600 |
| AT62 |  | korea |
| BB62 |  | CT 800/5A |
| BC62 |  | 1200 |
| B63 |  | PM2120 |
| C63 |  | 1 |
| D63 |  | 15000 |
| E63 | D63*C63 | 15000 |
| AQ63 | AN63*3000 | 28236.318 |
| AR63 |  | 2 |
| AS63 |  | 2500, 3000 |
| AT63 |  | korea |
| BB63 |  | CT 1000/5A |
| BC63 |  | 1300 |
| B64 |  | CT |
| C64 |  | 3 |
| D64 | IFERROR(VLOOKUP($E$25,$BB$47:$BB$72:$BC$47:$BC$72,2,FALSE),0) | 560 |
| E64 | D64*C64 | 1680 |
| AQ64 | AN64*3000 | 31765.857750000003 |
| AR64 |  | 3 |
| AS64 |  | 3200 |
| AT64 |  | korea |
| BB64 |  | CT 1200/5A |
| BC64 |  | 1500 |
| B65 |  | MCB |
| C65 |  | 1 |
| D65 |  | 820 |
| E65 | D65*C65 | 820 |
| AQ65 | AN65*3000 | 42354.477 |
| AR65 |  | 3 |
| AS65 |  | 4000 |
| AT65 |  | korea |
| BB65 |  | CT 1500/5A |
| BC65 |  | 1850 |
| B66 |  | PT |
| C66 |  | 1 |
| D66 |  | 2500 |
| E66 | IF(OR($G$5=$AW$38,$G$5=$AW$39,$G$5=$AW$40,$G$5=$AW$41),D66*C66,0) | 0 |
| AQ66 | AN66*3000 | 56472.636 |
| AR66 |  | 4 |
| AS66 |  | 5000 |
| AT66 |  | korea |
| BB66 |  | CT 1600/5A |
| BC66 |  | 2000 |
| B67 |  | WIRING AND OTHERS |
| C67 |  | 1 |
| D67 |  | 1500 |
| E67 | D67*C67 | 1500 |
| AQ67 | AN67*3000 | 70590.795 |
| AR67 |  | 4 |
| AS67 |  | 6300 |
| AT67 |  | korea |
| BB67 |  | CT 2000/5A |
| BC67 |  | 2450 |
| B68 |  | TOTAL |
| C68 |  | (blank) |
| D68 |  | (blank) |
| E68 | SUM(E63:E67) | 19000 |
| BB68 |  | CT 2500/5A |
| BC68 |  | 2850 |
| B69 |  | (blank) |
| C69 |  | (blank) |
| D69 |  | (blank) |
| E69 |  | (blank) |
| BB69 |  | CT 3000/5A |
| BC69 |  | 3400 |
| B70 |  | ACESSORIES |
| C70 |  | QTY |
| D70 |  | UNIT |
| E70 |  | TOTAL |
| BB70 |  | CT 4000/5A |
| BC70 |  | 4000 |
| B71 |  | WITH OUT PILOT LIGHT |
| C71 |  | 1 |
| D71 | IF($B$71=$AJ$71,0,200) | 0 |
| E71 | D71*C71 | 0 |
| BB71 |  | CT 5000/5A |
| BC71 |  | 5200 |
| B72 | IF(AND($B$5=$AS$27,$E$12=$AO$85),"VIEWING GLASS",IF(AND($B$5=$AS$27,$E$12=$AO$86),"VIEWING GLASS",IF(AND($B$5=$AS$27,$E$12=$AO$87),"VIEWING GLASS",IF(AND($B$5=$AS$26,$E$12=$AO$85),"VIEWING GLASS",IF(AND($B$5=$AS$26,$E$12=$AO$86),"VIEWING GLASS",IF(AND($B$5=$AS$26,$E$12=$AO$87),"VIEWING GLASS",IF(OR($B$5=$AS$25,$B$5=$AS$28),IF(OR($E$12=$AO$85,$E$12=$AO$86,$E$12=$AO$87),IF($B$71=$AJ$70,"VIEWING GLASS"),"NO VIEWING GLASS")))))))) | False |
| C72 |  | 1 |
| D72 | IF($B$72="NO VIEWING GLASS",0,IF($B$72="VIEWING GLASS",IF(OR($B$8=$AS$15,$B$8=$BB$34,$B$8=$BH$20,$B$8=$BE$50,$B$8=$BE$51),750,IF($B$72="VIEWING GLASS",IF(OR($B$8=$AS$16,$B$8=$BH$21,$B$8=$BB$35,$B$8=$BE$52),1500,IF($B$72="VIEWING GLASS",IF(OR($B$8=$AS$17,$B$8=$AS$18,$B$8=$BH$22,$B$8=$BH$23,$B$8=$BB$36,$B$8=$BB$37,$B$8=$BE$53,$B$8=$BE$54),3000,IF($B$72="VIEWING GLASS",IF(OR($B$8=$AS$19,$B$8=$BH$24,$B$8=$BB$38,$B$8=$BE$55,$B$8=$BE$56),6000,9000))))))))) | False |
| E72 | D72*C72 | 0 |
| BB72 |  | CT 6000/5A |
| BC72 |  | 5800 |
| B73 |  | TOTAL |
| C73 |  | (blank) |
| D73 |  | (blank) |
| E73 | SUM(E71:E72) | 0 |
| B74 |  | (blank) |
| C74 |  | (blank) |
| D74 |  | (blank) |
| E74 |  | (blank) |
| B75 |  | ACCESSORIES & OTHERS |
| C75 |  | QTY |
| D75 |  | UNIT |
| E75 |  | TOTAL |
| B76 |  | GEAR MOTOR |
| C76 | D19 | 1 |
| D76 |  | 24200 |
| E76 | D76*C76 | 24200 |
| B77 |  | OPENING RELEASE |
| C77 | D19 | 1 |
| D77 |  | 6600 |
| E77 | D77*C77 | 6600 |
| B78 |  | CLOSING RELEASE |
| C78 | D19 | 1 |
| D78 |  | 6600 |
| E78 | D78*C78 | 6600 |
| B79 |  | WIRING AND OTHERS |
| C79 |  | 1 |
| D79 |  | 80000 |
| E79 | D79*C79 | 80000 |
| B80 |  | WOODWARD CONTROL MODULE (EASY GEN 3200XT) |
| C80 | D19 | 1 |
| D80 |  | 320000 |
| E80 | D80*C80 | 320000 |
| B81 |  | ASSOCIATED WIRINGS MATERIALS |
| C81 |  | 1 |
| D81 |  | 100000 |
| E81 | D81*C81 | 100000 |
| Z81 |  | (blank) |
| B82 |  | TECHNICAL ASSITANCE FOR INSTALLATION, TESTING, |
| C82 |  | 1 |
| D82 |  | 50000 |
| E82 | D82*C82 | 50000 |
| Z82 |  | (blank) |
| B83 |  | COMMISSIONING & HANDS-ON ON THE ABOVE HARDWARE. |
| C83 |  | (blank) |
| D83 |  | (blank) |
| E83 | D83*C83 | 0 |
| Z83 |  | (blank) |
| B84 |  | TRAINING OF THE ABOVE WOODWARD HARDWARE |
| C84 |  | 1 |
| D84 |  | 0 |
| E84 | D84*C84 | 0 |
| Z84 |  | (blank) |
| AQ84 | VLOOKUP($E$12,$AO$84:$AP$87,2,FALSE) | 18697880 |
| AR84 |  | NEMA 1 |
| AS84 | 0 | 0 |
| AT84 | VLOOKUP($E$12,$AR$84:$AS$87,2,FALSE) | 1160 |
| B85 |  | (blank) |
| C85 |  | 1 |
| D85 |  | 0 |
| E85 | D85*C85 | 0 |
| Z85 |  | (blank) |
| AR85 |  | NEMA 12 |
| AS85 | C29*D29 | 1160 |
| B86 |  | (blank) |
| C86 |  | 1 |
| D86 |  | 0 |
| E86 | D86*C86 | 0 |
| Z86 |  | (blank) |
| AR86 |  | NEMA 3R |
| AS86 | AS85 | 1160 |
| B87 |  | (blank) |
| C87 |  | 1 |
| D87 |  | 0 |
| E87 | D87*C87 | 0 |
| Z87 |  | (blank) |
| AR87 |  | NEMA 4X |
| AS87 | AS86 | 1160 |
| B88 |  | (blank) |
| C88 |  | 1 |
| D88 |  | 0 |
| E88 | D88*C88 | 0 |
| Z88 | IF($E$12=$AO$85,", w/ rubber,",IF($E$12=$AO$84,",",", w/ canopy, w/ rubber,")) | , w/ rubber, |
| B89 |  | (blank) |
| C89 |  | 1 |
| D89 |  | 0 |
| E89 | D89*C89 | 0 |
| Z89 | IF(OR($G$5=$AW$36,$G$5=$AW$37,$G$5=$AW$35),"w/ neutral bus, w/ grounding bus", "w/ grounding bus") | w/ grounding bus |
| B90 |  | (blank) |
| C90 |  | 1 |
| D90 |  | 0 |
| E90 | D90*C90 | 0 |
| Z90 | IF(OR($D$21=$AJ$26,$D$21=$AJ$27,$D$21=$AJ$28),"Hairline finished","powder coated finished") | powder coated finished |
| B91 |  | (blank) |
| C91 |  | 1 |
| D91 |  | 0 |
| E91 | D91*C91 | 0 |
| Z91 |  | PANELBOARD |
| B92 |  | (blank) |
| C92 |  | 1 |
| D92 |  | 0 |
| E92 | D92*C92 | 0 |
| Z92 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&" complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I. 2.0mm ( ga # 14 ), w/ grounding bus, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished complete w/ universal lugs. |
| B93 |  | (blank) |
| C93 |  | 1 |
| D93 |  | 0 |
| E93 | D93*C93 | 0 |
| Z93 |  | (blank) |
| B94 |  | (blank) |
| C94 |  | 1 |
| D94 |  | 0 |
| E94 | D94*C94 | 0 |
| Z94 |  | (blank) |
| B95 |  | (blank) |
| C95 |  | 1 |
| D95 |  | 0 |
| E95 | D95*C95 | 0 |
| Z95 |  | ATS |
| B96 |  | (blank) |
| C96 |  | 1 |
| D96 |  | 0 |
| E96 | D96*C96 | 0 |
| Z96 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ intelligence system, w/ pilot light, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&", complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I. 2.0mm ( ga # 14 ), w/ intelligence system, w/ pilot light, w/ grounding bus, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| B97 |  | (blank) |
| C97 |  | 1 |
| D97 |  | 0 |
| E97 | D97*C97 | 0 |
| Z97 |  | (blank) |
| B98 |  | (blank) |
| C98 |  | 1 |
| D98 |  | 0 |
| E98 | D98*C98 | 0 |
| Z98 |  | (blank) |
| B99 |  | (blank) |
| C99 |  | 1 |
| D99 |  | 0 |
| E99 | D99*C99 | 0 |
| Z99 |  | (blank) |
| B100 |  | (blank) |
| C100 |  | 1 |
| D100 |  | 0 |
| E100 | D100*C100 | 0 |
| Z100 |  | MTS |
| B101 |  | (blank) |
| C101 |  | 1 |
| D101 |  | 0 |
| E101 | D101*C101 | 0 |
| Z101 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ mechanical interlock, w/ pilot light, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&", complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I. 2.0mm ( ga # 14 ), w/ mechanical interlock, w/ pilot light, w/ grounding bus, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| B102 |  | (blank) |
| C102 |  | 1 |
| D102 |  | 0 |
| E102 | D102*C102 | 0 |
| Z102 |  | (blank) |
| B103 |  | (blank) |
| C103 |  | 1 |
| D103 |  | 0 |
| E103 | D103*C103 | 0 |
| Z103 |  | (blank) |
| B104 |  | (blank) |
| C104 |  | 1 |
| D104 |  | 0 |
| E104 | D104*C104 | 0 |
| Z104 |  | FREE STANDING |
| B105 |  | (blank) |
| C105 |  | 1 |
| D105 |  | 0 |
| E105 | D105*C105 | 0 |
| Z105 |  | PANELBOARD |
| B106 |  | TOTAL |
| C106 |  | (blank) |
| D106 |  | (blank) |
| E106 | SUM(E76:E105) | 587400 |
| Z106 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ extension bus, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&" complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I. 2.0mm ( ga # 14 ), w/ extension bus, w/ grounding bus, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished complete w/ universal lugs. |
| Z107 |  | (blank) |
| Z108 |  | (blank) |
| Z109 |  | ATS |
| Z110 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ intelligence system, w/ pilot light, w/ extensions bus, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&", complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I. 2.0mm ( ga # 14 ), w/ intelligence system, w/ pilot light, w/ extensions bus, w/ grounding bus, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| Z111 |  | (blank) |
| Z112 |  | (blank) |
| Z113 |  | (blank) |
| Z114 |  | MTS |
| Z115 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ mechanical interlock, w/ pilot light, w/ extension bus, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&", complete w/ universal lugs." | Fabricated and assembled in NEMA 12 enclosure using G.I. 2.0mm ( ga # 14 ), w/ mechanical interlock, w/ pilot light, w/ extension bus, w/ grounding bus, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| Z116 |  | (blank) |

## MCP

| Cell | Original formula | Cached sample |
| --- | --- | --- |
| B12 |  | H |
| C12 | IF($B$5=$AS$25,VLOOKUP(B8,AS15:AV21,2,FALSE),IF($B$5=$AS$26,VLOOKUP(B8,$BB$34:$BJ$41,7,FALSE),IF($B$5=$AS$27,VLOOKUP(B8,$BH$20:$BL$26,3,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,3,FALSE),0))))+500 | 1700 |
| D12 |  | MM |
| E12 |  | NEMA 1 |
| B13 |  | W |
| C13 | IF($B$5=$AS$25,VLOOKUP(B8,AS15:AV21,3,FALSE),IF($B$5=$AS$26,VLOOKUP(B8,$BB$34:$BJ$41,8,FALSE),IF($B$5=$AS$27,VLOOKUP(B8,$BH$20:$BL$26,4,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,4,FALSE),0))))+300 | 1050 |
| D13 |  | MM |
| E13 |  | (blank) |
| B14 |  | D |
| C14 | IF($B$5=$AS$25,VLOOKUP(B8,AS15:AV21,4,FALSE),IF($B$5=$AS$26,VLOOKUP(B8,$BB$34:$BJ$41,9,FALSE),IF($B$5=$AS$27,VLOOKUP(B8,$BH$20:$BL$26,5,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,5,FALSE),0))))+150 | 1100 |
| D14 |  | MM |
| E14 |  | (blank) |
| AS15 |  | 15A-100A |
| AT15 | SUM(W21:W38)/2+150+J19+70+130 | 350 |
| AU15 | 120+J21*2+K19+120 | 240 |
| AV15 | L19+50+40 | 90 |
| AW15 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| AX15 | 150*R21*H21*G21 | 0 |
| AY15 | 0.4*(E47+E50) | 10969.035459672132 |
| AZ15 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| AQ16 |  | WT/mm2 |
| AS16 |  | 125A-250A |
| AT16 | SUM(W21:W38)/2+200+J19+50+130 | 380 |
| AU16 | 120+J21*2+K19+120 | 240 |
| AV16 | L19+40+55 | 95 |
| AW16 | H19*(220+SUM(W21:W38)/2)*R19 | 0 |
| AX16 | 200*R21*H21*G21 | 0 |
| AY16 | 0.4*(E47+E50) | 10969.035459672132 |
| AZ16 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| BB16 |  | METALCLAD ELECTRIC CORPORATION |
| BH16 |  | MTS COMPUTATIONS |
| B17 |  | BODY (MM2) |
| C17 | (C12*C14)*2+(C12*C13)*2+2*(C13*C14) | 9620000 |
| D17 |  | (blank) |
| E17 |  | (blank) |
| Z17 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),$Z$80,IF($B$5=$AS$26,IF(OR(B8=BB38,B8=BB39,B8=BB40),Z110,Z96),IF($B$5=$AS$27,IF(OR(B8=BH24,B8=BH25,B8=BH26),Z115,Z101),IF(OR(B8=AS20,B8=AS21,B8=AS19,B8=BE55,B8=BE56,B8=BE57,B8=BE58),Z106,Z92)))) | Fabricated and assembled in NEMA 1 enclosure using G.I. 2.0mm ( ga # 14 ), w/ extension bus, w/ neutral bus, w/ grounding bus, w/ baseplate, w/ deadfront, powder coated finished complete w/ universal lugs. |
| AA17 |  | (blank) |
| AB17 |  | (blank) |
| AC17 |  | (blank) |
| AD17 |  | (blank) |
| AE17 |  | (blank) |
| AF17 |  | (blank) |
| AG17 |  | (blank) |
| AQ17 | AP17/AK17 | 9.722222222222223e-06 |
| AS17 |  | 300A-400A |
| AT17 | SUM(W21:W38)/2+250+J19+50+150 | 450 |
| AU17 | 200+J21*2+K19+200 | 400 |
| AV17 | L19+30+55+20 | 105 |
| AW17 | H19*(220+SUM(W21:W38)/2)*R19 | 0 |
| AX17 | 240*R21*H21*G21 | 0 |
| AY17 | 0.4*(E47+E50) | 10969.035459672132 |
| AZ17 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| B18 |  | Dead Front (MM2) |
| C18 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,C12*C13) | 1785000 |
| D18 |  | (blank) |
| E18 |  | (blank) |
| Z18 |  | (blank) |
| AA18 |  | (blank) |
| AB18 |  | (blank) |
| AC18 |  | (blank) |
| AD18 |  | (blank) |
| AE18 |  | (blank) |
| AF18 |  | (blank) |
| AG18 |  | (blank) |
| AQ18 | AP18/AK18 | 9.722222222222223e-06 |
| AS18 |  | 500A-600A |
| AT18 | SUM(W21:W38)/2+300+J19+50+170 | 520 |
| AU18 | 250+J21*2+K19+250 | 500 |
| AV18 | L19+50+55+20 | 125 |
| AW18 | H19*(220+SUM(W21:W38)/2)*R19 | 0 |
| AX18 | 240*R21*H21*G21 | 0 |
| AY18 | 0.4*(E47+E50) | 10969.035459672132 |
| AZ18 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| BB18 |  | ATS WITH ENCLOSURE, WITH INTELLIGENCE SYSTEM |
| BE18 |  | APRIL 2011 PRICE LIST |
| B19 |  | ACRYLYC DEADFRONT |
| C19 | C12*C13 | 1785000 |
| D19 |  | (blank) |
| E19 |  | (blank) |
| G19 | IF(OR($B$5=AS26,$B$5=AS27),2,1) | 1 |
| H19 |  | (blank) |
| I19 |  | (blank) |
| J19 |  | (blank) |
| K19 |  | (blank) |
| L19 |  | (blank) |
| M19 |  | (blank) |
| N19 |  | (blank) |
| O19 |  | (blank) |
| P19 |  | (blank) |
| Q19 |  | (blank) |
| R19 |  | (blank) |
| S19 |  | (blank) |
| T19 | VLOOKUP($B$5,$AS$25:$AU$30,3,FALSE) | 0 |
| U19 | IF($B$5=$AS$25,VLOOKUP($B$8,$AS$15:$AX$21,5,FALSE),IF($B$5=$AS$26,VLOOKUP($B$8,$BB$34:$BG$41,6,FALSE),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BL$26,2,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,2,FALSE),0)))) | 0 |
| V19 | VLOOKUP($B$5,$AS$25:$AS$28:$AS$25:$AU$28,2,FALSE) | 0 |
| W19 | K19 | 0 |
| X19 | T19+U19+V19 | 0 |
| Z19 |  | (blank) |
| AA19 |  | (blank) |
| AB19 |  | (blank) |
| AC19 |  | (blank) |
| AD19 |  | (blank) |
| AE19 |  | (blank) |
| AF19 |  | (blank) |
| AG19 |  | (blank) |
| AQ19 | AP19/AK19 | 1.0069444444444445e-05 |
| AS19 |  | 700A-1600A |
| AT19 | SUM(W21:W38)/2+500+J19+100+300 | 900 |
| AU19 | 300+J21*2+K19+300 | 600 |
| AV19 | L19+100+600 | 700 |
| AW19 | H19*(220+SUM(W21:W38)/1)*R19 | 0 |
| AX19 | 300*R21*H21*G21 | 0 |
| AY19 | 0.4*(E47+E50) | 10969.035459672132 |
| AZ19 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| BB19 |  | RATING |
| BC19 |  | CAT. # |
| BD19 |  | PRICE 220V |
| BE19 |  | PRICE 480V |
| BF19 |  | ENCLOSURE SIZE |
| BH19 |  | RATING |
| BI19 |  | MAIN BUSBAR |
| BJ19 |  | H |
| BK19 |  | W |
| BL19 |  | D |
| BM19 |  | COST OF LABOR |
| BN19 |  | MARK UP |
| BO19 |  | MECHANICAL INT |
| BP19 |  | BUSBAR |
| B20 |  | CANOPY |
| C20 | (165+C13)*(65+C13) | 1354725 |
| D20 |  | (blank) |
| E20 |  | (blank) |
| G20 |  | BRANCHES |
| H20 |  | (blank) |
| I20 |  | (blank) |
| J20 |  | (blank) |
| K20 |  | (blank) |
| L20 |  | (blank) |
| M20 |  | (blank) |
| N20 |  | (blank) |
| O20 |  | (blank) |
| P20 |  | (blank) |
| Q20 |  | (blank) |
| R20 |  | (blank) |
| S20 |  | (blank) |
| T20 |  | (blank) |
| U20 |  | (blank) |
| V20 |  | (blank) |
| W20 |  | (blank) |
| X20 |  | (blank) |
| Z20 | IF($B$5=$AS$28,"RATING :","MAIN :") | MAIN : |
| AA20 | G19 | 1 |
| AB20 | IF(I19="","",I19) | (blank) |
| AC20 | IF(H19=3,"3P",IF(H19=2,"2P",IF(H19=1,"1P",IF(H19=4,"4P","")))) | (blank) |
| AD20 | IF(AC20="1P","230V",G5) | 400V |
| AE20 | IF($AF$20="","",IF(OR(AD20=$AW$32,AD20=$AW$33,AD20=$AW$34),N19,O19)) | (blank) |
| AF20 | IF(AG20="","",VLOOKUP(AG20,$M$45:$T$2693,8,FALSE)) | (blank) |
| AG20 | IF(M19="","",M19) | (blank) |
| AQ20 | AP20/AK20 | 1.388888888888889e-05 |
| AS20 |  | 2000A-3200A |
| AT20 | SUM(W21:W38)/1+500+J19+200+400 | 1100 |
| AU20 | 400+K19+250 | 650 |
| AV20 | L19+250+700 | 950 |
| AW20 | H19*(2000+SUM(W21:W38)/1)*R19 | 0 |
| AX20 | 500*R21*H21*G21 | 0 |
| AY20 | 0.4*(E47+E50) | 10969.035459672132 |
| AZ20 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| BB20 |  | 60AT/60AF |
| BC20 |  | EZD |
| BD20 |  | 30240 |
| BE20 |  | 36540 |
| BF20 |  | 23" X 20" X 12" |
| BH20 |  | 20A-100A |
| BI20 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BJ20 | SUM(W21:W38)/2+240+J19+70+130 | 440 |
| BK20 | 100+K19+50+K19+100 | 250 |
| BL20 | L19+50+40 | 90 |
| BM20 | 0.4*(E47+E50) | 10969.035459672132 |
| BN20 | 0.2*E47+0.15*(E48+E49+E50) | 5484.517729836066 |
| BO20 |  | 200 |
| BP20 | 150*R21*H21*G21 | 0 |
| BQ20 |  | BRANCES BUSBAR |
| B21 |  | Cover (MM2) |
| C21 | C12*C13 | 1785000 |
| D21 | IF($E$12=$AO$87,IF(OR(B8=AS19,B8=AS20,B8=AS21,B8=BH24,B8=BH25,B8=BH26,B8=BB38,B8=BB40,B8=BB39,B8=BE55,B8=BE56,B8=BE57,B8=BE58),AJ102,AJ101),IF(OR(B8=AS19,B8=AS20,B8=AS21,B8=BH24,B8=BH25,B8=BH26,B8=BB38,B8=BB40,B8=BB39,B8=BE55,B8=BE56,B8=BE57,B8=BE58),AJ95,AJ94)) | G.I. 2.0mm ( ga # 14 ) |
| E21 |  | (blank) |
| G21 |  | (blank) |
| H21 |  | (blank) |
| I21 |  | (blank) |
| J21 |  | (blank) |
| K21 |  | (blank) |
| L21 |  | (blank) |
| M21 |  | (blank) |
| N21 |  | (blank) |
| O21 |  | (blank) |
| P21 |  | (blank) |
| Q21 |  | (blank) |
| R21 |  | (blank) |
| S21 |  | (blank) |
| T21 | Q21*G21 | 0 |
| U21 | IF($B$5=$AS$25,VLOOKUP($B$8,AS15:$AX$21,6,FALSE),IF($B$5=$AS$26,IF(OR($G$5=$AW$32,$G$5=$AW$33,$G$5=$AW$34,$G$5=$AW$38,$G$5=$AW$39,$G$5=$AW$40,$G$5=$AW$41),VLOOKUP($B$8,$BB$34:$BO$40,13,FALSE),VLOOKUP($B$8,$BB$34:$BO$40,14,FALSE)),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BP$26,9,FALSE)))) | 0 |
| V21 | S21*G21 | 0 |
| W21 | K21*G21 | 0 |
| X21 | T21+U21+V21 | 0 |
| Z21 |  | BRANCHES : |
| AA21 | IF(G21="","",G21) | (blank) |
| AB21 | IF(I21="","",I21) | (blank) |
| AC21 | IF(H21=3,"3P",IF(H21=2,"2P",IF(H21=1,"1P",IF(H21=4,"4P","")))) | (blank) |
| AD21 | IF(AC21="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE21 | IF(AF21="","",IF(OR(AD21=$AW$32,AD21=$AW$33,AD21=$AW$34),N21,O21)) | (blank) |
| AF21 | IFERROR(IF(AG21="","",VLOOKUP(AG21,$M$45:$T$2693,8,FALSE)),AF20) | (blank) |
| AG21 | IF(M21="","",M21) | (blank) |
| AQ21 | AP21/AK21 | 1.5972222222222224e-05 |
| AS21 |  | 4000A-6000A |
| AT21 | SUM(W21:W38)/1+600+J19+200+400 | 1200 |
| AU21 | 500+K19+250 | 750 |
| AV21 | L19+250+700 | 950 |
| AW21 | H19*(2000+SUM(W21:W38)/1)*R19 | 0 |
| AX21 | 500*R21*H21*G21 | 0 |
| AY21 | 0.4*(E47+E50) | 10969.035459672132 |
| AZ21 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| BB21 |  | 225AF |
| BC21 |  | EZD, FEV |
| BD21 |  | 34419 |
| BE21 |  | 40719 |
| BF21 |  | 23" X 20" X 12" |
| BH21 |  | 125A-250A |
| BI21 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BJ21 | SUM(W21:W38)/2+270+J19+165 | 435 |
| BK21 | 100+K19+50+K19+100 | 250 |
| BL21 | L19+40+55 | 95 |
| BM21 | 0.4*(E47+E50) | 10969.035459672132 |
| BN21 | 0.2*E47+0.15*(E48+E49+E50) | 5484.517729836066 |
| BO21 |  | 200 |
| BP21 | 200*R21*H21*G21 | 0 |
| BQ21 | IF(H21=4, "1250", "1150")*G21 | 0 |
| B22 |  | BASE PLATE |
| C22 | C12*80*2 | 272000 |
| D22 |  | (blank) |
| E22 |  | (blank) |
| G22 |  | (blank) |
| H22 |  | (blank) |
| I22 |  | (blank) |
| J22 |  | (blank) |
| K22 |  | (blank) |
| L22 |  | (blank) |
| M22 |  | (blank) |
| N22 |  | (blank) |
| O22 |  | (blank) |
| P22 |  | (blank) |
| Q22 |  | (blank) |
| R22 |  | (blank) |
| S22 |  | (blank) |
| T22 | Q22*G22 | 0 |
| U22 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R22*H22,IF($B$8=$BH$21,200*R22*H22,IF($B$8=$BH$22,200*R22*H22,IF($B$8=$BH$23,240*R22*H22,IF($B$8=$BH$24,300*R22*H22,IF($B$8=$BH$25,500*R22*H22,IF($B$8=$BH$26,(BQ22*R22*H22),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R22*H22,IF($B$8=$AS$16,200*R22*H22,IF($B$8=$AS$17,240*R22*H22,IF($B$8=$AS$18,240*R22*H22,IF($B$8=$AS$19,300*R22*H22,IF($B$8=$AS$20,500*R22*H22,IF($B$8=$AS$21,500*R22*H22,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R22*H22,IF($B$8=$BB$35,200*R22*H22,IF($B$8=$BB$36,240*R22*H22,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R22*H22,IF($G$5=$AW$33,240*R22*H22,IF($G$5=$AW$34,240*R22*H22,200*R22*H22))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R22*H22,IF($G$5=$AW$33,240*R22*H22,IF($G$5=$AW$34,240*R22*H22,600/2*R22*H22))),IF($B$8=$BB$39,600/2*R22*H22,IF($B$8=$BB$40,600/2*R22*H22,0))))))))))*G22 | 0 |
| V22 | S22*G22 | 0 |
| W22 | K22*G22 | 0 |
| X22 | T22+U22+V22 | 0 |
| Z22 |  | (blank) |
| AA22 | IF(G22="","",G22) | (blank) |
| AB22 | IF(I22="","",I22) | (blank) |
| AC22 | IF(H22=3,"3P",IF(H22=2,"2P",IF(H22=1,"1P",IF(H22=4,"4P","")))) | (blank) |
| AD22 | IF(AC22="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE22 | IF(AF22="","",IF(OR(AD22=$AW$32,AD22=$AW$33,AD22=$AW$34),N22,O22)) | (blank) |
| AF22 | IFERROR(IF(AG22="","",VLOOKUP(AG22,$M$45:$T$2693,8,FALSE)),AF21) | (blank) |
| AG22 | IF(M22="","",M22) | (blank) |
| AQ22 | AP22/AK22 | 2.013888888888889e-05 |
| BB22 |  | 400AF |
| BC22 |  | NBD, THJK |
| BD22 |  | 46200 |
| BE22 |  | 52500 |
| BF22 |  | 38" X 28" X 15" |
| BH22 |  | 300A-400A |
| BI22 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BJ22 | SUM(W21:W38)/2+250+J19+380 | 630 |
| BK22 | 100+K19+50+K19+100 | 250 |
| BL22 | L19+30+55+50 | 135 |
| BM22 | 0.4*(E47+E50) | 10969.035459672132 |
| BN22 | 0.2*E47+0.15*(E48+E49+E50) | 5484.517729836066 |
| BO22 |  | 300 |
| BP22 | 200*R21*H21*G21 | 0 |
| BQ22 | IF(H22=4, "1250", "1150")*G22 | 0 |
| B23 |  | TOTAL AREA (MM2) |
| C23 | AQ84 | 13462000 |
| D23 | VLOOKUP($D$21,$AJ$91:$AM$111,4,FALSE) | 0.0010514646600376244 |
| E23 | IF($J$8="",D23*C23,D23*C23*J8) | 14154.8172534265 |
| G23 |  | (blank) |
| H23 |  | (blank) |
| I23 |  | (blank) |
| J23 |  | (blank) |
| K23 |  | (blank) |
| L23 |  | (blank) |
| M23 |  | (blank) |
| N23 |  | (blank) |
| O23 |  | (blank) |
| P23 |  | (blank) |
| Q23 |  | (blank) |
| R23 |  | (blank) |
| S23 |  | (blank) |
| T23 | Q23*G23 | 0 |
| U23 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R23*H23,IF($B$8=$BH$21,200*R23*H23,IF($B$8=$BH$22,200*R23*H23,IF($B$8=$BH$23,240*R23*H23,IF($B$8=$BH$24,300*R23*H23,IF($B$8=$BH$25,500*R23*H23,IF($B$8=$BH$26,(BQ23*R23*H23),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R23*H23,IF($B$8=$AS$16,200*R23*H23,IF($B$8=$AS$17,240*R23*H23,IF($B$8=$AS$18,240*R23*H23,IF($B$8=$AS$19,300*R23*H23,IF($B$8=$AS$20,500*R23*H23,IF($B$8=$AS$21,500*R23*H23,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R23*H23,IF($B$8=$BB$35,200*R23*H23,IF($B$8=$BB$36,240*R23*H23,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R23*H23,IF($G$5=$AW$33,240*R23*H23,IF($G$5=$AW$34,240*R23*H23,200*R23*H23))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R23*H23,IF($G$5=$AW$33,240*R23*H23,IF($G$5=$AW$34,240*R23*H23,600/2*R23*H23))),IF($B$8=$BB$39,600/2*R23*H23,IF($B$8=$BB$40,600/2*R23*H23,0))))))))))*G23 | 0 |
| V23 | S23*G23 | 0 |
| W23 | K23*G23 | 0 |
| X23 | T23+U23+V23 | 0 |
| Z23 |  | (blank) |
| AA23 | IF(G23="","",G23) | (blank) |
| AB23 | IF(I23="","",I23) | (blank) |
| AC23 | IF(H23=3,"3P",IF(H23=2,"2P",IF(H23=1,"1P",IF(H23=4,"4P","")))) | (blank) |
| AD23 | IF(AC23="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE23 | IF(AF23="","",IF(OR(AD23=$AW$32,AD23=$AW$33,AD23=$AW$34),N23,O23)) | (blank) |
| AF23 | IFERROR(IF(AG23="","",VLOOKUP(AG23,$M$45:$T$2693,8,FALSE)),AF22) | (blank) |
| AG23 | IF(M23="","",M23) | (blank) |
| AQ23 | AP23/AK23 | 2.013888888888889e-05 |
| BB23 |  | 600AF |
| BC23 |  | NBD, THJK |
| BD23 |  | 51397.5 |
| BE23 |  | 57697 |
| BF23 |  | 38" X 28" X 15" |
| BH23 |  | 500A-600A |
| BI23 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BJ23 | SUM(W21:W38)/2+300+J19+445 | 745 |
| BK23 | 100+K19+50+K19+100 | 250 |
| BL23 | L19+50+55+40 | 145 |
| BM23 | 0.4*(E47+E50) | 10969.035459672132 |
| BN23 | 0.2*E47+0.15*(E48+E49+E50) | 5484.517729836066 |
| BO23 |  | 500 |
| BP23 | 240*R21*H21*G21 | 0 |
| BQ23 | IF(H23=4, "1250", "1150")*G23 | 0 |
| B24 |  | TOTAL AREA (IN2) |
| C24 | 0.001548*C23 | 20839.176 |
| D24 |  | (blank) |
| E24 |  | (blank) |
| G24 |  | (blank) |
| H24 |  | (blank) |
| I24 |  | (blank) |
| J24 |  | (blank) |
| K24 |  | (blank) |
| L24 |  | (blank) |
| M24 |  | (blank) |
| N24 |  | (blank) |
| O24 |  | (blank) |
| P24 |  | (blank) |
| Q24 |  | (blank) |
| R24 |  | (blank) |
| S24 |  | (blank) |
| T24 | Q24*G24 | 0 |
| U24 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R24*H24,IF($B$8=$BH$21,200*R24*H24,IF($B$8=$BH$22,200*R24*H24,IF($B$8=$BH$23,240*R24*H24,IF($B$8=$BH$24,300*R24*H24,IF($B$8=$BH$25,500*R24*H24,IF($B$8=$BH$26,(BQ24*R24*H24),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R24*H24,IF($B$8=$AS$16,200*R24*H24,IF($B$8=$AS$17,240*R24*H24,IF($B$8=$AS$18,240*R24*H24,IF($B$8=$AS$19,300*R24*H24,IF($B$8=$AS$20,500*R24*H24,IF($B$8=$AS$21,500*R24*H24,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R24*H24,IF($B$8=$BB$35,200*R24*H24,IF($B$8=$BB$36,240*R24*H24,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R24*H24,IF($G$5=$AW$33,240*R24*H24,IF($G$5=$AW$34,240*R24*H24,200*R24*H24))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R24*H24,IF($G$5=$AW$33,240*R24*H24,IF($G$5=$AW$34,240*R24*H24,600/2*R24*H24))),IF($B$8=$BB$39,600/2*R24*H24,IF($B$8=$BB$40,600/2*R24*H24,0))))))))))*G24 | 0 |
| V24 | S24*G24 | 0 |
| W24 | K24*G24 | 0 |
| X24 | T24+U24+V24 | 0 |
| Z24 |  | (blank) |
| AA24 | IF(G24="","",G24) | (blank) |
| AB24 | IF(I24="","",I24) | (blank) |
| AC24 | IF(H24=3,"3P",IF(H24=2,"2P",IF(H24=1,"1P",IF(H24=4,"4P","")))) | (blank) |
| AD24 | IF(AC24="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE24 | IF(AF24="","",IF(OR(AD24=$AW$32,AD24=$AW$33,AD24=$AW$34),N24,O24)) | (blank) |
| AF24 | IFERROR(IF(AG24="","",VLOOKUP(AG24,$M$45:$T$2693,8,FALSE)),AF23) | (blank) |
| AG24 | IF(M24="","",M24) | (blank) |
| AQ24 | AP24/AK24 | 2.013888888888889e-05 |
| AS24 |  | DESCRIPTION |
| AT24 |  | MAIN LUGS |
| AU24 |  | BREAKER |
| BB24 |  | 800AF |
| BC24 |  | MAL, NS, THKMA |
| BD24 |  | 66066 |
| BE24 |  | 72366 |
| BF24 |  | 62" X 38" X 18" |
| BH24 |  | 700A-1200A |
| BI24 | H19*(1200+SUM(W21:W38)/1)*R19 | 0 |
| BJ24 | SUM(W21:W38)/2+500+J19+1000 | 1500 |
| BK24 | 200+K19+200+K19+200 | 600 |
| BL24 | L19+200+700 | 900 |
| BM24 | 0.28*(E47+E50) | 7678.324821770493 |
| BN24 | 0.2*E47+0.15*(E48+E49+E50) | 5484.517729836066 |
| BO24 |  | 800 |
| BP24 | 300*R21*H21*G21 | 0 |
| BQ24 | IF(H24=4, "1250", "1150")*G24 | 0 |
| B25 |  | METERING >>>> |
| C25 |  | (blank) |
| D25 |  | (blank) |
| E25 |  | CT 50/5A |
| G25 |  | (blank) |
| H25 |  | (blank) |
| I25 |  | (blank) |
| J25 |  | (blank) |
| K25 |  | (blank) |
| L25 |  | (blank) |
| M25 |  | (blank) |
| N25 |  | (blank) |
| O25 |  | (blank) |
| P25 |  | (blank) |
| Q25 |  | (blank) |
| R25 |  | (blank) |
| S25 |  | (blank) |
| T25 | Q25*G25 | 0 |
| U25 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R25*H25,IF($B$8=$BH$21,200*R25*H25,IF($B$8=$BH$22,200*R25*H25,IF($B$8=$BH$23,240*R25*H25,IF($B$8=$BH$24,300*R25*H25,IF($B$8=$BH$25,500*R25*H25,IF($B$8=$BH$26,(BQ25*R25*H25),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R25*H25,IF($B$8=$AS$16,200*R25*H25,IF($B$8=$AS$17,240*R25*H25,IF($B$8=$AS$18,240*R25*H25,IF($B$8=$AS$19,300*R25*H25,IF($B$8=$AS$20,500*R25*H25,IF($B$8=$AS$21,500*R25*H25,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R25*H25,IF($B$8=$BB$35,200*R25*H25,IF($B$8=$BB$36,240*R25*H25,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R25*H25,IF($G$5=$AW$33,240*R25*H25,IF($G$5=$AW$34,240*R25*H25,200*R25*H25))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R25*H25,IF($G$5=$AW$33,240*R25*H25,IF($G$5=$AW$34,240*R25*H25,600/2*R25*H25))),IF($B$8=$BB$39,600/2*R25*H25,IF($B$8=$BB$40,600/2*R25*H25,0))))))))))*G25 | 0 |
| V25 | S25*G25 | 0 |
| W25 | K25*G25 | 0 |
| X25 | T25+U25+V25 | 0 |
| Z25 |  | (blank) |
| AA25 | IF(G25="","",G25) | (blank) |
| AB25 | IF(I25="","",I25) | (blank) |
| AC25 | IF(H25=3,"3P",IF(H25=2,"2P",IF(H25=1,"1P",IF(H25=4,"4P","")))) | (blank) |
| AD25 | IF(AC25="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE25 | IF(AF25="","",IF(OR(AD25=$AW$32,AD25=$AW$33,AD25=$AW$34),N25,O25)) | (blank) |
| AF25 | IFERROR(IF(AG25="","",VLOOKUP(AG25,$M$45:$T$2693,8,FALSE)),AF24) | (blank) |
| AG25 | IF(M25="","",M25) | (blank) |
| AQ25 | AP25/AK25 | 2.4305555555555554e-05 |
| AS25 |  | PANELBOARD |
| AT25 | S19 | 0 |
| AU25 | Q19 | 0 |
| BB25 |  | 1000AF |
| BC25 |  | MAL, NS, THKMA |
| BD25 |  | 72765 |
| BE25 |  | 79065 |
| BF25 |  | 72" X 38" X 25" |
| BH25 |  | 1600A-3200A |
| BI25 | H19*(2400+SUM(W21:W38)/1)*R19 | 0 |
| BJ25 | SUM(W21:W38)/2+700+J19+1000 | 1700 |
| BK25 | 200+K19+200+K19+200 | 600 |
| BL25 | L19+400+700 | 1100 |
| BM25 | 0.28*(E47+E50) | 7678.324821770493 |
| BN25 | 0.2*E47+0.15*(E48+E49+E50) | 5484.517729836066 |
| BO25 |  | 1200 |
| BP25 | 500*R21*H21*G21 | 0 |
| BQ25 | IF(H25=4, "1250", "1150")*G25 | 0 |
| B26 |  | SUB TOTAL |
| C26 |  | (blank) |
| D26 |  | (blank) |
| E26 | SUM(E17:E25) | 14154.8172534265 |
| G26 |  | (blank) |
| H26 |  | (blank) |
| I26 |  | (blank) |
| J26 |  | (blank) |
| K26 |  | (blank) |
| L26 |  | (blank) |
| M26 |  | (blank) |
| N26 |  | (blank) |
| O26 |  | (blank) |
| P26 |  | (blank) |
| Q26 |  | (blank) |
| R26 |  | (blank) |
| S26 |  | (blank) |
| T26 | Q26*G26 | 0 |
| U26 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R26*H26,IF($B$8=$BH$21,200*R26*H26,IF($B$8=$BH$22,200*R26*H26,IF($B$8=$BH$23,240*R26*H26,IF($B$8=$BH$24,300*R26*H26,IF($B$8=$BH$25,500*R26*H26,IF($B$8=$BH$26,(BQ26*R26*H26),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R26*H26,IF($B$8=$AS$16,200*R26*H26,IF($B$8=$AS$17,240*R26*H26,IF($B$8=$AS$18,240*R26*H26,IF($B$8=$AS$19,300*R26*H26,IF($B$8=$AS$20,500*R26*H26,IF($B$8=$AS$21,500*R26*H26,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R26*H26,IF($B$8=$BB$35,200*R26*H26,IF($B$8=$BB$36,240*R26*H26,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R26*H26,IF($G$5=$AW$33,240*R26*H26,IF($G$5=$AW$34,240*R26*H26,200*R26*H26))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R26*H26,IF($G$5=$AW$33,240*R26*H26,IF($G$5=$AW$34,240*R26*H26,600/2*R26*H26))),IF($B$8=$BB$39,600/2*R26*H26,IF($B$8=$BB$40,600/2*R26*H26,0))))))))))*G26 | 0 |
| V26 | S26*G26 | 0 |
| W26 | K26*G26 | 0 |
| X26 | T26+U26+V26 | 0 |
| Z26 |  | (blank) |
| AA26 | IF(G26="","",G26) | (blank) |
| AB26 | IF(I26="","",I26) | (blank) |
| AC26 | IF(H26=3,"3P",IF(H26=2,"2P",IF(H26=1,"1P",IF(H26=4,"4P","")))) | (blank) |
| AD26 | IF(AC26="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE26 | IF(AF26="","",IF(OR(AD26=$AW$32,AD26=$AW$33,AD26=$AW$34),N26,O26)) | (blank) |
| AF26 | IFERROR(IF(AG26="","",VLOOKUP(AG26,$M$45:$T$2693,8,FALSE)),AF25) | (blank) |
| AG26 | IF(M26="","",M26) | (blank) |
| AS26 |  | AUTOMATIC TRANSFER SWITCH ( ATS ) |
| AT26 | S19*3 | 0 |
| AU26 | Q19*2 | 0 |
| BB26 |  | 1600AF |
| BC26 |  | SQ.D. NS |
| BD26 |  | 98000 |
| BE26 |  | 104000 |
| BF26 |  | 72" X 38" X 25" |
| BH26 |  | ACB |
| BI26 | H19*(1300)*R19 | 0 |
| BJ26 |  | 2100 |
| BK26 | 250+K19+250 | 500 |
| BL26 | L19+400+700 | 1100 |
| BM26 | 0.28*(E47+E50) | 7678.324821770493 |
| BN26 | 0.2*E47+0.15*(E48+E49+E50) | 5484.517729836066 |
| BO26 |  | 23000 |
| BP26 | (BQ21*R21*H21)+(1300*R19*H21)*G21 | 0 |
| BQ26 | IF(H26=4, "1250", "1150")*G26 | 0 |
| B27 |  | (blank) |
| C27 |  | (blank) |
| D27 |  | (blank) |
| E27 |  | (blank) |
| G27 |  | (blank) |
| H27 |  | (blank) |
| I27 |  | (blank) |
| J27 |  | (blank) |
| K27 |  | (blank) |
| L27 |  | (blank) |
| M27 |  | (blank) |
| N27 |  | (blank) |
| O27 |  | (blank) |
| P27 |  | (blank) |
| Q27 |  | (blank) |
| R27 |  | (blank) |
| S27 |  | (blank) |
| T27 | Q27*G27 | 0 |
| U27 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R27*H27,IF($B$8=$BH$21,200*R27*H27,IF($B$8=$BH$22,200*R27*H27,IF($B$8=$BH$23,240*R27*H27,IF($B$8=$BH$24,300*R27*H27,IF($B$8=$BH$25,500*R27*H27,IF($B$8=$BH$26,(BQ27*R27*H27),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R27*H27,IF($B$8=$AS$16,200*R27*H27,IF($B$8=$AS$17,240*R27*H27,IF($B$8=$AS$18,240*R27*H27,IF($B$8=$AS$19,300*R27*H27,IF($B$8=$AS$20,500*R27*H27,IF($B$8=$AS$21,500*R27*H27,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R27*H27,IF($B$8=$BB$35,200*R27*H27,IF($B$8=$BB$36,240*R27*H27,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R27*H27,IF($G$5=$AW$33,240*R27*H27,IF($G$5=$AW$34,240*R27*H27,200*R27*H27))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R27*H27,IF($G$5=$AW$33,240*R27*H27,IF($G$5=$AW$34,240*R27*H27,600/2*R27*H27))),IF($B$8=$BB$39,600/2*R27*H27,IF($B$8=$BB$40,600/2*R27*H27,0))))))))))*G27 | 0 |
| V27 | S27*G27 | 0 |
| W27 | K27*G27 | 0 |
| X27 | T27+U27+V27 | 0 |
| Z27 |  | (blank) |
| AA27 | IF(G27="","",G27) | (blank) |
| AB27 | IF(I27="","",I27) | (blank) |
| AC27 | IF(H27=3,"3P",IF(H27=2,"2P",IF(H27=1,"1P",IF(H27=4,"4P","")))) | (blank) |
| AD27 | IF(AC27="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE27 | IF(AF27="","",IF(OR(AD27=$AW$32,AD27=$AW$33,AD27=$AW$34),N27,O27)) | (blank) |
| AF27 | IFERROR(IF(AG27="","",VLOOKUP(AG27,$M$45:$T$2693,8,FALSE)),AF26) | (blank) |
| AG27 | IF(M27="","",M27) | (blank) |
| AS27 |  | MANUAL TRANSFER SWITCH ( MTS ) |
| AT27 | S19*3 | 0 |
| AU27 | Q19*2 | 0 |
| BB27 |  | 2000AF |
| BC27 |  | SQ.D. NS |
| BD27 |  | 147840 |
| BE27 |  | 154140 |
| BF27 |  | 80" X 40" X 48" |
| BJ27 | SUM(W21:W38)/2+700+J19+1000 | 1700 |
| BQ27 | IF(H27=4, "1250", "1150")*G27 | 0 |
| B28 |  | DESCRIPTION |
| C28 |  | QUANTITY |
| D28 |  | UNIT COST |
| E28 |  | AMOUNT |
| G28 |  | (blank) |
| H28 |  | (blank) |
| I28 |  | (blank) |
| J28 |  | (blank) |
| K28 |  | (blank) |
| L28 |  | (blank) |
| M28 |  | (blank) |
| N28 |  | (blank) |
| O28 |  | (blank) |
| P28 |  | (blank) |
| Q28 |  | (blank) |
| R28 |  | (blank) |
| S28 |  | (blank) |
| T28 | Q28*G28 | 0 |
| U28 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R28*H28,IF($B$8=$BH$21,200*R28*H28,IF($B$8=$BH$22,200*R28*H28,IF($B$8=$BH$23,240*R28*H28,IF($B$8=$BH$24,300*R28*H28,IF($B$8=$BH$25,500*R28*H28,IF($B$8=$BH$26,(BQ28*R28*H28),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R28*H28,IF($B$8=$AS$16,200*R28*H28,IF($B$8=$AS$17,240*R28*H28,IF($B$8=$AS$18,240*R28*H28,IF($B$8=$AS$19,300*R28*H28,IF($B$8=$AS$20,500*R28*H28,IF($B$8=$AS$21,500*R28*H28,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R28*H28,IF($B$8=$BB$35,200*R28*H28,IF($B$8=$BB$36,240*R28*H28,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R28*H28,IF($G$5=$AW$33,240*R28*H28,IF($G$5=$AW$34,240*R28*H28,200*R28*H28))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R28*H28,IF($G$5=$AW$33,240*R28*H28,IF($G$5=$AW$34,240*R28*H28,600/2*R28*H28))),IF($B$8=$BB$39,600/2*R28*H28,IF($B$8=$BB$40,600/2*R28*H28,0))))))))))*G28 | 0 |
| V28 | S28*G28 | 0 |
| W28 | K28*G28 | 0 |
| X28 | T28+U28+V28 | 0 |
| Z28 |  | (blank) |
| AA28 | IF(G28="","",G28) | (blank) |
| AB28 | IF(I28="","",I28) | (blank) |
| AC28 | IF(H28=3,"3P",IF(H28=2,"2P",IF(H28=1,"1P",IF(H28=4,"4P","")))) | (blank) |
| AD28 | IF(AC28="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE28 | IF(AF28="","",IF(OR(AD28=$AW$32,AD28=$AW$33,AD28=$AW$34),N28,O28)) | (blank) |
| AF28 | IFERROR(IF(AG28="","",VLOOKUP(AG28,$M$45:$T$2693,8,FALSE)),AF27) | (blank) |
| AG28 | IF(M28="","",M28) | (blank) |
| AS28 |  | ENCLOSED CIRCUIT BREAKER ( ECB ) |
| AT28 | S19 | 0 |
| AU28 | Q19 | 0 |
| BB28 |  | ACB |
| BQ28 | IF(H28=4, "1250", "1150")*G28 | 0 |
| B29 |  | RUBBER |
| C29 | (C12*2)+(C13*2) | 5500 |
| D29 |  | 0.2 |
| E29 | IF($J$8="",AT84,AT84*J8) | 0 |
| G29 |  | (blank) |
| H29 |  | (blank) |
| I29 |  | (blank) |
| J29 |  | (blank) |
| K29 |  | (blank) |
| L29 |  | (blank) |
| M29 |  | (blank) |
| N29 |  | (blank) |
| O29 |  | (blank) |
| P29 |  | (blank) |
| Q29 |  | (blank) |
| R29 |  | (blank) |
| S29 |  | (blank) |
| T29 | Q29*G29 | 0 |
| U29 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R29*H29,IF($B$8=$BH$21,200*R29*H29,IF($B$8=$BH$22,200*R29*H29,IF($B$8=$BH$23,240*R29*H29,IF($B$8=$BH$24,300*R29*H29,IF($B$8=$BH$25,500*R29*H29,IF($B$8=$BH$26,(BQ29*R29*H29),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R29*H29,IF($B$8=$AS$16,200*R29*H29,IF($B$8=$AS$17,240*R29*H29,IF($B$8=$AS$18,240*R29*H29,IF($B$8=$AS$19,300*R29*H29,IF($B$8=$AS$20,500*R29*H29,IF($B$8=$AS$21,500*R29*H29,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R29*H29,IF($B$8=$BB$35,200*R29*H29,IF($B$8=$BB$36,240*R29*H29,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R29*H29,IF($G$5=$AW$33,240*R29*H29,IF($G$5=$AW$34,240*R29*H29,200*R29*H29))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R29*H29,IF($G$5=$AW$33,240*R29*H29,IF($G$5=$AW$34,240*R29*H29,600/2*R29*H29))),IF($B$8=$BB$39,600/2*R29*H29,IF($B$8=$BB$40,600/2*R29*H29,0))))))))))*G29 | 0 |
| V29 | S29*G29 | 0 |
| W29 | K29*G29 | 0 |
| X29 | T29+U29+V29 | 0 |
| Z29 |  | (blank) |
| AA29 | IF(G29="","",G29) | (blank) |
| AB29 | IF(I29="","",I29) | (blank) |
| AC29 | IF(H29=3,"3P",IF(H29=2,"2P",IF(H29=1,"1P",IF(H29=4,"4P","")))) | (blank) |
| AD29 | IF(AC29="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE29 | IF(AF29="","",IF(OR(AD29=$AW$32,AD29=$AW$33,AD29=$AW$34),N29,O29)) | (blank) |
| AF29 | IFERROR(IF(AG29="","",VLOOKUP(AG29,$M$45:$T$2693,8,FALSE)),AF28) | (blank) |
| AG29 | IF(M29="","",M29) | (blank) |
| BQ29 | IF(H29=4, "1250", "1150")*G29 | 0 |
| B30 |  | PAINT(in2) |
| C30 | C24 | 20839.176 |
| D30 |  | 0.35 |
| E30 | IF($J$8="",D30*C30,D30*C30*J8) | 7293.7116 |
| G30 |  | (blank) |
| H30 |  | (blank) |
| I30 |  | (blank) |
| J30 |  | (blank) |
| K30 |  | (blank) |
| L30 |  | (blank) |
| M30 |  | (blank) |
| N30 |  | (blank) |
| O30 |  | (blank) |
| P30 |  | (blank) |
| Q30 |  | (blank) |
| R30 |  | (blank) |
| S30 |  | (blank) |
| T30 | Q30*G30 | 0 |
| U30 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R30*H30,IF($B$8=$BH$21,200*R30*H30,IF($B$8=$BH$22,200*R30*H30,IF($B$8=$BH$23,240*R30*H30,IF($B$8=$BH$24,300*R30*H30,IF($B$8=$BH$25,500*R30*H30,IF($B$8=$BH$26,(BQ30*R30*H30),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R30*H30,IF($B$8=$AS$16,200*R30*H30,IF($B$8=$AS$17,240*R30*H30,IF($B$8=$AS$18,240*R30*H30,IF($B$8=$AS$19,300*R30*H30,IF($B$8=$AS$20,500*R30*H30,IF($B$8=$AS$21,500*R30*H30,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R30*H30,IF($B$8=$BB$35,200*R30*H30,IF($B$8=$BB$36,240*R30*H30,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R30*H30,IF($G$5=$AW$33,240*R30*H30,IF($G$5=$AW$34,240*R30*H30,200*R30*H30))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R30*H30,IF($G$5=$AW$33,240*R30*H30,IF($G$5=$AW$34,240*R30*H30,600/2*R30*H30))),IF($B$8=$BB$39,600/2*R30*H30,IF($B$8=$BB$40,600/2*R30*H30,0))))))))))*G30 | 0 |
| V30 | S30*G30 | 0 |
| W30 | K30*G30 | 0 |
| X30 | T30+U30+V30 | 0 |
| Z30 |  | (blank) |
| AA30 | IF(G30="","",G30) | (blank) |
| AB30 | IF(I30="","",I30) | (blank) |
| AC30 | IF(H30=3,"3P",IF(H30=2,"2P",IF(H30=1,"1P",IF(H30=4,"4P","")))) | (blank) |
| AD30 | IF(AC30="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE30 | IF(AF30="","",IF(OR(AD30=$AW$32,AD30=$AW$33,AD30=$AW$34),N30,O30)) | (blank) |
| AF30 | IFERROR(IF(AG30="","",VLOOKUP(AG30,$M$45:$T$2693,8,FALSE)),AF29) | (blank) |
| AG30 | IF(M30="","",M30) | (blank) |
| BB30 |  | ATS COMPUTATIONS |
| BQ30 | IF(H30=4, "1250", "1150")*G30 | 0 |
| B31 |  | METERING |
| C31 |  | (blank) |
| D31 |  | (blank) |
| E31 | IF($D$25=$B$61,E67,) | 0 |
| G31 |  | (blank) |
| H31 |  | (blank) |
| I31 |  | (blank) |
| J31 |  | (blank) |
| K31 |  | (blank) |
| L31 |  | (blank) |
| M31 |  | (blank) |
| N31 |  | (blank) |
| O31 |  | (blank) |
| P31 |  | (blank) |
| Q31 |  | (blank) |
| R31 |  | (blank) |
| S31 |  | (blank) |
| T31 | Q31*G31 | 0 |
| U31 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R31*H31,IF($B$8=$BH$21,200*R31*H31,IF($B$8=$BH$22,200*R31*H31,IF($B$8=$BH$23,240*R31*H31,IF($B$8=$BH$24,300*R31*H31,IF($B$8=$BH$25,500*R31*H31,IF($B$8=$BH$26,(BQ31*R31*H31),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R31*H31,IF($B$8=$AS$16,200*R31*H31,IF($B$8=$AS$17,240*R31*H31,IF($B$8=$AS$18,240*R31*H31,IF($B$8=$AS$19,300*R31*H31,IF($B$8=$AS$20,500*R31*H31,IF($B$8=$AS$21,500*R31*H31,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R31*H31,IF($B$8=$BB$35,200*R31*H31,IF($B$8=$BB$36,240*R31*H31,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R31*H31,IF($G$5=$AW$33,240*R31*H31,IF($G$5=$AW$34,240*R31*H31,200*R31*H31))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R31*H31,IF($G$5=$AW$33,240*R31*H31,IF($G$5=$AW$34,240*R31*H31,600/2*R31*H31))),IF($B$8=$BB$39,600/2*R31*H31,IF($B$8=$BB$40,600/2*R31*H31,0))))))))))*G31 | 0 |
| V31 | S31*G31 | 0 |
| W31 | K31*G31 | 0 |
| X31 | T31+U31+V31 | 0 |
| Z31 |  | (blank) |
| AA31 | IF(G31="","",G31) | (blank) |
| AB31 | IF(I31="","",I31) | (blank) |
| AC31 | IF(H31=3,"3P",IF(H31=2,"2P",IF(H31=1,"1P",IF(H31=4,"4P","")))) | (blank) |
| AD31 | IF(AC31="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE31 | IF(AF31="","",IF(OR(AD31=$AW$32,AD31=$AW$33,AD31=$AW$34),N31,O31)) | (blank) |
| AF31 | IFERROR(IF(AG31="","",VLOOKUP(AG31,$M$45:$T$2693,8,FALSE)),AF30) | (blank) |
| AG31 | IF(M31="","",M31) | (blank) |
| BQ31 | IF(H31=4, "1250", "1150")*G31 | 0 |
| B32 |  | GROUND BUSBAR |
| C32 | IF($B$5=$AS$25,401,IF($B$5=$AS$26,$C$13,401)) | 401 |
| D32 | 0.5*R19 | 0 |
| E32 | D32*C32*J8 | 0 |
| G32 |  | (blank) |
| H32 |  | (blank) |
| I32 |  | (blank) |
| J32 |  | (blank) |
| K32 |  | (blank) |
| L32 |  | (blank) |
| M32 |  | (blank) |
| N32 |  | (blank) |
| O32 |  | (blank) |
| P32 |  | (blank) |
| Q32 |  | (blank) |
| R32 |  | (blank) |
| S32 |  | (blank) |
| T32 | Q32*G32 | 0 |
| U32 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R32*H32,IF($B$8=$BH$21,200*R32*H32,IF($B$8=$BH$22,200*R32*H32,IF($B$8=$BH$23,240*R32*H32,IF($B$8=$BH$24,300*R32*H32,IF($B$8=$BH$25,500*R32*H32,IF($B$8=$BH$26,(BQ32*R32*H32),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R32*H32,IF($B$8=$AS$16,200*R32*H32,IF($B$8=$AS$17,240*R32*H32,IF($B$8=$AS$18,240*R32*H32,IF($B$8=$AS$19,300*R32*H32,IF($B$8=$AS$20,500*R32*H32,IF($B$8=$AS$21,500*R32*H32,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R32*H32,IF($B$8=$BB$35,200*R32*H32,IF($B$8=$BB$36,240*R32*H32,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R32*H32,IF($G$5=$AW$33,240*R32*H32,IF($G$5=$AW$34,240*R32*H32,200*R32*H32))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R32*H32,IF($G$5=$AW$33,240*R32*H32,IF($G$5=$AW$34,240*R32*H32,600/2*R32*H32))),IF($B$8=$BB$39,600/2*R32*H32,IF($B$8=$BB$40,600/2*R32*H32,0))))))))))*G32 | 0 |
| V32 | S32*G32 | 0 |
| W32 | K32*G32 | 0 |
| X32 | T32+U32+V32 | 0 |
| Z32 |  | (blank) |
| AA32 | IF(G32="","",G32) | (blank) |
| AB32 | IF(I32="","",I32) | (blank) |
| AC32 | IF(H32=3,"3P",IF(H32=2,"2P",IF(H32=1,"1P",IF(H32=4,"4P","")))) | (blank) |
| AD32 | IF(AC32="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE32 | IF(AF32="","",IF(OR(AD32=$AW$32,AD32=$AW$33,AD32=$AW$34),N32,O32)) | (blank) |
| AF32 | IFERROR(IF(AG32="","",VLOOKUP(AG32,$M$45:$T$2693,8,FALSE)),AF31) | (blank) |
| AG32 | IF(M32="","",M32) | (blank) |
| AW32 |  | 220V |
| AX32 |  | ENCLOSURE AND BUSBAR |
| BQ32 | IF(H32=4, "1250", "1150")*G32 | 0 |
| B33 |  | NEUTRAL BUSBAR |
| C33 | IF($B$5=$AS$27,IF($B$8=$BH$26,$BJ$27,C12),IF($B$5=$AS$28,C12/6,C12)) | 1700 |
| D33 | R19 | 0 |
| E33 | IF(OR($G$5=$AW$35,$G$5=$AW$36,$G$5=$AW$37),D33*C33,0)*J8 | 0 |
| G33 |  | (blank) |
| H33 |  | (blank) |
| I33 |  | (blank) |
| J33 |  | (blank) |
| K33 |  | (blank) |
| L33 |  | (blank) |
| M33 |  | (blank) |
| N33 |  | (blank) |
| O33 |  | (blank) |
| P33 |  | (blank) |
| Q33 |  | (blank) |
| R33 |  | (blank) |
| S33 |  | (blank) |
| T33 | Q33*G33 | 0 |
| U33 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R33*H33,IF($B$8=$BH$21,200*R33*H33,IF($B$8=$BH$22,200*R33*H33,IF($B$8=$BH$23,240*R33*H33,IF($B$8=$BH$24,300*R33*H33,IF($B$8=$BH$25,500*R33*H33,IF($B$8=$BH$26,(BQ33*R33*H33),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R33*H33,IF($B$8=$AS$16,200*R33*H33,IF($B$8=$AS$17,240*R33*H33,IF($B$8=$AS$18,240*R33*H33,IF($B$8=$AS$19,300*R33*H33,IF($B$8=$AS$20,500*R33*H33,IF($B$8=$AS$21,500*R33*H33,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R33*H33,IF($B$8=$BB$35,200*R33*H33,IF($B$8=$BB$36,240*R33*H33,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R33*H33,IF($G$5=$AW$33,240*R33*H33,IF($G$5=$AW$34,240*R33*H33,200*R33*H33))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R33*H33,IF($G$5=$AW$33,240*R33*H33,IF($G$5=$AW$34,240*R33*H33,600/2*R33*H33))),IF($B$8=$BB$39,600/2*R33*H33,IF($B$8=$BB$40,600/2*R33*H33,0))))))))))*G33 | 0 |
| V33 | S33*G33 | 0 |
| W33 | K33*G33 | 0 |
| X33 | T33+U33+V33 | 0 |
| Z33 |  | (blank) |
| AA33 | IF(G33="","",G33) | (blank) |
| AB33 | IF(I33="","",I33) | (blank) |
| AC33 | IF(H33=3,"3P",IF(H33=2,"2P",IF(H33=1,"1P",IF(H33=4,"4P","")))) | (blank) |
| AD33 | IF(AC33="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE33 | IF(AF33="","",IF(OR(AD33=$AW$32,AD33=$AW$33,AD33=$AW$34),N33,O33)) | (blank) |
| AF33 | IFERROR(IF(AG33="","",VLOOKUP(AG33,$M$45:$T$2693,8,FALSE)),AF32) | (blank) |
| AG33 | IF(M33="","",M33) | (blank) |
| AW33 |  | 230V |
| AX33 |  | ENCLOSURE, BUSBAR AND LUGS |
| BB33 |  | RATING |
| BC33 |  | CAT. # |
| BD33 |  | PRICE 220V |
| BE33 |  | PRICE 480V |
| BF33 |  | ENCLOSURE SIZE |
| BG33 |  | MAIN BUSBAR |
| BH33 |  | H |
| BI33 |  | W |
| BJ33 |  | D |
| BK33 |  | COST OF LABOR |
| BL33 |  | MARK UP230V |
| BM33 |  | MARK UP400V |
| BN33 |  | BUSBAR 230V |
| BO33 |  | BUSBAR 400V |
| BQ33 | IF(H33=4, "1250", "1150")*G33 | 0 |
| B34 |  | Common Busbar |
| C34 | IF(J8=1,0,((1000*J8)-1000)) | 0 |
| D34 | R19*H19 | 0 |
| E34 | D34*C34 | 0 |
| G34 |  | (blank) |
| H34 |  | (blank) |
| I34 |  | (blank) |
| J34 |  | (blank) |
| K34 |  | (blank) |
| L34 |  | (blank) |
| M34 |  | (blank) |
| N34 |  | (blank) |
| O34 |  | (blank) |
| P34 |  | (blank) |
| Q34 |  | (blank) |
| R34 |  | (blank) |
| S34 |  | (blank) |
| T34 | Q34*G34 | 0 |
| U34 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R34*H34,IF($B$8=$BH$21,200*R34*H34,IF($B$8=$BH$22,200*R34*H34,IF($B$8=$BH$23,240*R34*H34,IF($B$8=$BH$24,300*R34*H34,IF($B$8=$BH$25,500*R34*H34,IF($B$8=$BH$26,(BQ34*R34*H34),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R34*H34,IF($B$8=$AS$16,200*R34*H34,IF($B$8=$AS$17,240*R34*H34,IF($B$8=$AS$18,240*R34*H34,IF($B$8=$AS$19,300*R34*H34,IF($B$8=$AS$20,500*R34*H34,IF($B$8=$AS$21,500*R34*H34,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R34*H34,IF($B$8=$BB$35,200*R34*H34,IF($B$8=$BB$36,240*R34*H34,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R34*H34,IF($G$5=$AW$33,240*R34*H34,IF($G$5=$AW$34,240*R34*H34,200*R34*H34))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R34*H34,IF($G$5=$AW$33,240*R34*H34,IF($G$5=$AW$34,240*R34*H34,600/2*R34*H34))),IF($B$8=$BB$39,600/2*R34*H34,IF($B$8=$BB$40,600/2*R34*H34,0))))))))))*G34 | 0 |
| V34 | S34*G34 | 0 |
| W34 | K34*G34 | 0 |
| X34 | T34+U34+V34 | 0 |
| Z34 |  | (blank) |
| AA34 | IF(G34="","",G34) | (blank) |
| AB34 | IF(I34="","",I34) | (blank) |
| AC34 | IF(H34=3,"3P",IF(H34=2,"2P",IF(H34=1,"1P",IF(H34=4,"4P","")))) | (blank) |
| AD34 | IF(AC34="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE34 | IF(AF34="","",IF(OR(AD34=$AW$32,AD34=$AW$33,AD34=$AW$34),N34,O34)) | (blank) |
| AF34 | IFERROR(IF(AG34="","",VLOOKUP(AG34,$M$45:$T$2693,8,FALSE)),AF33) | (blank) |
| AG34 | IF(M34="","",M34) | (blank) |
| AW34 |  | 240V |
| AX34 |  | BREAKER, BUSBAR & LUGS |
| BB34 |  | 20A-100A |
| BC34 |  | EZD |
| BD34 |  | 30000 |
| BE34 |  | 30000 |
| BF34 |  | 23" X 20" X 12" |
| BG34 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BH34 | SUM(W21:W38)/2+290 | 290 |
| BI34 |  | 510 |
| BJ34 |  | 310 |
| BK34 | 0.4*(E47+E46) | 10969.035459672132 |
| BL34 | 0.2*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BM34 | 0.2*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BN34 | 150*R21*H21*G21 | 0 |
| BO34 | 150*R21*H21*G21 | 0 |
| BQ34 | IF(H34=4, "1250", "1150")*G34 | 0 |
| B35 |  | Extended Busbar |
| C35 |  | 1500 |
| D35 | R19 | 0 |
| E35 | IF(OR($B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),D35*C35,0)*J8 | 0 |
| G35 |  | (blank) |
| H35 |  | (blank) |
| I35 |  | (blank) |
| J35 |  | (blank) |
| K35 |  | (blank) |
| L35 |  | (blank) |
| M35 |  | (blank) |
| N35 |  | (blank) |
| O35 |  | (blank) |
| P35 |  | (blank) |
| Q35 |  | (blank) |
| R35 |  | (blank) |
| S35 |  | (blank) |
| T35 | Q35*G35 | 0 |
| U35 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R35*H35,IF($B$8=$BH$21,200*R35*H35,IF($B$8=$BH$22,200*R35*H35,IF($B$8=$BH$23,240*R35*H35,IF($B$8=$BH$24,300*R35*H35,IF($B$8=$BH$25,500*R35*H35,IF($B$8=$BH$26,(BQ35*R35*H35),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R35*H35,IF($B$8=$AS$16,200*R35*H35,IF($B$8=$AS$17,240*R35*H35,IF($B$8=$AS$18,240*R35*H35,IF($B$8=$AS$19,300*R35*H35,IF($B$8=$AS$20,500*R35*H35,IF($B$8=$AS$21,500*R35*H35,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R35*H35,IF($B$8=$BB$35,200*R35*H35,IF($B$8=$BB$36,240*R35*H35,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R35*H35,IF($G$5=$AW$33,240*R35*H35,IF($G$5=$AW$34,240*R35*H35,200*R35*H35))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R35*H35,IF($G$5=$AW$33,240*R35*H35,IF($G$5=$AW$34,240*R35*H35,600/2*R35*H35))),IF($B$8=$BB$39,600/2*R35*H35,IF($B$8=$BB$40,600/2*R35*H35,0))))))))))*G35 | 0 |
| V35 | S35*G35 | 0 |
| W35 | K35*G35 | 0 |
| X35 | T35+U35+V35 | 0 |
| Z35 |  | (blank) |
| AA35 | IF(G35="","",G35) | (blank) |
| AB35 | IF(I35="","",I35) | (blank) |
| AC35 | IF(H35=3,"3P",IF(H35=2,"2P",IF(H35=1,"1P",IF(H35=4,"4P","")))) | (blank) |
| AD35 | IF(AC35="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE35 | IF(AF35="","",IF(OR(AD35=$AW$32,AD35=$AW$33,AD35=$AW$34),N35,O35)) | (blank) |
| AF35 | IFERROR(IF(AG35="","",VLOOKUP(AG35,$M$45:$T$2693,8,FALSE)),AF34) | (blank) |
| AG35 | IF(M35="","",M35) | (blank) |
| AW35 |  | 380V |
| BB35 |  | 125A-250A |
| BC35 |  | EZD, FEV |
| BD35 |  | 30000 |
| BE35 |  | 30000 |
| BF35 |  | 23" X 20" X 12" |
| BG35 | H19*(500+SUM(W21:W38)/2)*R19 | 0 |
| BH35 | SUM(W21:W38)/2+820 | 820 |
| BI35 |  | 590 |
| BJ35 |  | 360 |
| BK35 | 0.4*(E47+E46) | 10969.035459672132 |
| BL35 | 0.15*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BM35 | 0.2*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BN35 | 200*R21*H21*G21 | 0 |
| BO35 | 200*R21*H21*G21 | 0 |
| BQ35 | IF(H35=4, "1250", "1150")*G35 | 0 |
| B36 |  | Mechanical Interlock |
| C36 |  | 1 |
| D36 | IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BO$26,8,FALSE),0) | 0 |
| E36 | IF($B$5=$AS$27,D36*C36,0) | 0 |
| G36 |  | (blank) |
| H36 |  | (blank) |
| I36 |  | (blank) |
| J36 |  | (blank) |
| K36 |  | (blank) |
| L36 |  | (blank) |
| M36 |  | (blank) |
| N36 |  | (blank) |
| O36 |  | (blank) |
| P36 |  | (blank) |
| Q36 |  | (blank) |
| R36 |  | (blank) |
| S36 |  | (blank) |
| T36 | Q36*G36 | 0 |
| U36 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R36*H36,IF($B$8=$BH$21,200*R36*H36,IF($B$8=$BH$22,200*R36*H36,IF($B$8=$BH$23,240*R36*H36,IF($B$8=$BH$24,300*R36*H36,IF($B$8=$BH$25,500*R36*H36,IF($B$8=$BH$26,(BQ36*R36*H36),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R36*H36,IF($B$8=$AS$16,200*R36*H36,IF($B$8=$AS$17,240*R36*H36,IF($B$8=$AS$18,240*R36*H36,IF($B$8=$AS$19,300*R36*H36,IF($B$8=$AS$20,500*R36*H36,IF($B$8=$AS$21,500*R36*H36,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R36*H36,IF($B$8=$BB$35,200*R36*H36,IF($B$8=$BB$36,240*R36*H36,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R36*H36,IF($G$5=$AW$33,240*R36*H36,IF($G$5=$AW$34,240*R36*H36,200*R36*H36))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R36*H36,IF($G$5=$AW$33,240*R36*H36,IF($G$5=$AW$34,240*R36*H36,600/2*R36*H36))),IF($B$8=$BB$39,600/2*R36*H36,IF($B$8=$BB$40,600/2*R36*H36,0))))))))))*G36 | 0 |
| V36 | S36*G36 | 0 |
| W36 | K36*G36 | 0 |
| X36 | T36+U36+V36 | 0 |
| Z36 |  | (blank) |
| AA36 | IF(G36="","",G36) | (blank) |
| AB36 | IF(I36="","",I36) | (blank) |
| AC36 | IF(H36=3,"3P",IF(H36=2,"2P",IF(H36=1,"1P",IF(H36=4,"4P","")))) | (blank) |
| AD36 | IF(AC36="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE36 | IF(AF36="","",IF(OR(AD36=$AW$32,AD36=$AW$33,AD36=$AW$34),N36,O36)) | (blank) |
| AF36 | IFERROR(IF(AG36="","",VLOOKUP(AG36,$M$45:$T$2693,8,FALSE)),AF35) | (blank) |
| AG36 | IF(M36="","",M36) | (blank) |
| AW36 |  | 400V |
| BB36 |  | 300A-400A |
| BC36 |  | NBD, THJK |
| BD36 |  | 40000 |
| BE36 |  | 40000 |
| BF36 |  | 38" X 28" X 15" |
| BG36 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BH36 | SUM(W21:W38)/2+970 | 970 |
| BI36 |  | 710 |
| BJ36 |  | 380 |
| BK36 | 0.4*(E47+E46) | 10969.035459672132 |
| BL36 | 0.2*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BM36 | 0.2*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BN36 | 240*R21*H21*G21 | 0 |
| BO36 | 240*R21*H21*G21 | 0 |
| BQ36 | IF(H36=4, "1250", "1150")*G36 | 0 |
| B37 |  | Pilot Light |
| C37 |  | 2 |
| D37 |  | 200 |
| E37 | IF($B$5=$AS$27,D37*C37,0) | 0 |
| G37 |  | (blank) |
| H37 |  | (blank) |
| I37 |  | (blank) |
| J37 |  | (blank) |
| K37 |  | (blank) |
| L37 |  | (blank) |
| M37 |  | (blank) |
| N37 |  | (blank) |
| O37 |  | (blank) |
| P37 |  | (blank) |
| Q37 |  | (blank) |
| R37 |  | (blank) |
| S37 |  | (blank) |
| T37 | Q37*G37 | 0 |
| U37 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R37*H37,IF($B$8=$BH$21,200*R37*H37,IF($B$8=$BH$22,200*R37*H37,IF($B$8=$BH$23,240*R37*H37,IF($B$8=$BH$24,300*R37*H37,IF($B$8=$BH$25,500*R37*H37,IF($B$8=$BH$26,(BQ37*R37*H37),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R37*H37,IF($B$8=$AS$16,200*R37*H37,IF($B$8=$AS$17,240*R37*H37,IF($B$8=$AS$18,240*R37*H37,IF($B$8=$AS$19,300*R37*H37,IF($B$8=$AS$20,500*R37*H37,IF($B$8=$AS$21,500*R37*H37,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R37*H37,IF($B$8=$BB$35,200*R37*H37,IF($B$8=$BB$36,240*R37*H37,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R37*H37,IF($G$5=$AW$33,240*R37*H37,IF($G$5=$AW$34,240*R37*H37,200*R37*H37))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R37*H37,IF($G$5=$AW$33,240*R37*H37,IF($G$5=$AW$34,240*R37*H37,600/2*R37*H37))),IF($B$8=$BB$39,600/2*R37*H37,IF($B$8=$BB$40,600/2*R37*H37,0))))))))))*G37 | 0 |
| V37 | S37*G37 | 0 |
| W37 | K37*G37 | 0 |
| X37 | T37+U37+V37 | 0 |
| Z37 |  | (blank) |
| AA37 | IF(G37="","",G37) | (blank) |
| AB37 | IF(I37="","",I37) | (blank) |
| AC37 | IF(H37=3,"3P",IF(H37=2,"2P",IF(H37=1,"1P",IF(H37=4,"4P","")))) | (blank) |
| AD37 | IF(AC37="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE37 | IF(AF37="","",IF(OR(AD37=$AW$32,AD37=$AW$33,AD37=$AW$34),N37,O37)) | (blank) |
| AF37 | IFERROR(IF(AG37="","",VLOOKUP(AG37,$M$45:$T$2693,8,FALSE)),AF36) | (blank) |
| AG37 | IF(M37="","",M37) | (blank) |
| AW37 |  | 415V |
| BB37 |  | 500A-600A |
| BC37 |  | NBD, THJK |
| BD37 |  | 45000 |
| BE37 |  | 45000 |
| BF37 |  | 38" X 28" X 15" |
| BG37 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BH37 | SUM(W21:W38)/2+970 | 970 |
| BI37 |  | 710 |
| BJ37 |  | 380 |
| BK37 | 0.4*(E47+E46) | 10969.035459672132 |
| BL37 | 0.2*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BM37 | 0.15*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BN37 | 240*R21*H21*G21 | 0 |
| BO37 | 200*R21*H21*G21 | 0 |
| BQ37 | IF(H37=4, "1250", "1150")*G37 | 0 |
| B38 |  | Cutting(pts) |
| C38 | IF(OR($B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26),50,IF($B$5=$AS$26,50,10)) | 10 |
| D38 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),5,10) | 10 |
| E38 | IF($J$8="",D38*C38,D38*C38*$J$8) | 100 |
| G38 |  | (blank) |
| H38 |  | (blank) |
| I38 |  | (blank) |
| J38 |  | (blank) |
| K38 |  | (blank) |
| L38 |  | (blank) |
| M38 |  | (blank) |
| N38 |  | (blank) |
| O38 |  | (blank) |
| P38 |  | (blank) |
| Q38 |  | (blank) |
| R38 |  | (blank) |
| S38 |  | (blank) |
| T38 | Q38*G38 | 0 |
| U38 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R38*H38,IF($B$8=$BH$21,200*R38*H38,IF($B$8=$BH$22,200*R38*H38,IF($B$8=$BH$23,240*R38*H38,IF($B$8=$BH$24,300*R38*H38,IF($B$8=$BH$25,500*R38*H38,IF($B$8=$BH$26,(BQ38*R38*H38),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R38*H38,IF($B$8=$AS$16,200*R38*H38,IF($B$8=$AS$17,240*R38*H38,IF($B$8=$AS$18,240*R38*H38,IF($B$8=$AS$19,300*R38*H38,IF($B$8=$AS$20,500*R38*H38,IF($B$8=$AS$21,500*R38*H38,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R38*H38,IF($B$8=$BB$35,200*R38*H38,IF($B$8=$BB$36,240*R38*H38,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R38*H38,IF($G$5=$AW$33,240*R38*H38,IF($G$5=$AW$34,240*R38*H38,200*R38*H38))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R38*H38,IF($G$5=$AW$33,240*R38*H38,IF($G$5=$AW$34,240*R38*H38,600/2*R38*H38))),IF($B$8=$BB$39,600/2*R38*H38,IF($B$8=$BB$40,600/2*R38*H38,0))))))))))*G38 | 0 |
| V38 | S38*G38 | 0 |
| W38 | K38*G38 | 0 |
| X38 | T38+U38+V38 | 0 |
| Z38 |  | (blank) |
| AA38 | IF(G38="","",G38) | (blank) |
| AB38 | IF(I38="","",I38) | (blank) |
| AC38 | IF(H38=3,"3P",IF(H38=2,"2P",IF(H38=1,"1P",IF(H38=4,"4P","")))) | (blank) |
| AD38 | IF(AC38="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE38 | IF(AF38="","",IF(OR(AD38=$AW$32,AD38=$AW$33,AD38=$AW$34),N38,O38)) | (blank) |
| AF38 | IFERROR(IF(AG38="","",VLOOKUP(AG38,$M$45:$T$2693,8,FALSE)),AF37) | (blank) |
| AG38 | IF(M38="","",M38) | (blank) |
| AQ38 |  | Price/3M |
| AR38 |  | BUS PLY |
| AS38 |  | CB Size(Amps) |
| AT38 |  | Supplier |
| AW38 |  | 440V |
| BB38 |  | 800A |
| BC38 |  | MAL, NS, THKMA |
| BD38 |  | 46000 |
| BE38 |  | 46000 |
| BF38 |  | 62" X 38" X 18" |
| BG38 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BH38 | SUM(W21:W38)/2+1580 | 1580 |
| BI38 |  | 970 |
| BJ38 |  | 800 |
| BK38 | 0.28*(E47+E46) | 7678.324821770493 |
| BL38 | 0.15*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BM38 | 0.2*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BN38 | 240*R21*H21*G21 | 0 |
| BO38 | 600/2*R21*H21*G21 | 0 |
| BQ38 | IF(H38=4, "1250", "1150")*G38 | 0 |
| B39 |  | Bending(pts) |
| C39 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),10,IF($B$8=BB41,(40*4)*J8,IF(OR($B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26),50,IF($B$5=$AS$26,50,21)))) | 21 |
| D39 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),5,10) | 10 |
| E39 | IF($J$8="",D39*C39,D39*C39*$J$8) | 210 |
| AQ39 | 266*1.1 | 292.6 |
| AR39 |  | 1 |
| AS39 |  | 15, 20, 30 |
| AT39 |  | local |
| AW39 |  | 460V |
| BB39 |  | 1000A-1600A |
| BC39 |  | MAL, NS, THKMA |
| BD39 |  | 48000 |
| BE39 |  | 48000 |
| BF39 |  | 72" X 38" X 25" |
| BG39 | H19*(1000+SUM(W21:W38)/2)*R19 | 0 |
| BH39 | SUM(W21:W38)/2+1830 | 1830 |
| BI39 |  | 970 |
| BJ39 |  | 1000 |
| BK39 | 0.28*(E47+E46) | 7678.324821770493 |
| BL39 | 0.15*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BM39 | 0.2*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BN39 | 600/2*R21*H21*G21 | 0 |
| BO39 | 600/2*R21*H21*G21 | 0 |
| B40 |  | Others |
| C40 |  | 1 |
| D40 | 0.15*(E32)+0.02*(E26) | 283.09634506853 |
| E40 | IF($J$8="",D40*C40,D40*C40*$J$8) | 283.09634506853 |
| AQ40 | 1.1*293 | 322.3 |
| AR40 |  | 1 |
| AS40 |  | 15, 20, 31 |
| AT40 |  | local |
| AW40 |  | 480V |
| BB40 |  | 2000A-3200A |
| BC40 |  | SQ.D. NS |
| BD40 | 4725+110000 | 114725 |
| BE40 | 4725+116000 | 120725 |
| BF40 |  | 80" X 40" X 48" |
| BG40 | H19*(1200+SUM(W21:W38)/2)*R19 | 0 |
| BH40 | SUM(W21:W38)/2+2100 | 2100 |
| BI40 |  | 1000 |
| BJ40 |  | 1200 |
| BK40 | 0.28*(E47+E46) | 7678.324821770493 |
| BL40 | 0.15*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BM40 | 0.2*E46+0.15*(E48+E49+E47) | 4113.388297377049 |
| BN40 | IF($G$21="1",((500*R21*H21)+(1200*R19*H21)*1),(500*R21*H21)+(1200*R19*H21)*1)+(600/2*R21*H21*(G21-1)) | 0 |
| BO40 | IF($G$21="1",((500*R21*H21)+(1200*R19*H21)*1),(500*R21*H21)+(1200*R19*H21)*1)+(600/2*R21*H21*(G21-1)) | 0 |
| B41 |  | Door Handle |
| C41 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),2,2)*J8 | 2 |
| D41 | IF(OR($B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58,),400,200) | 400 |
| E41 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,D41*C41) | 800 |
| AQ41 | 1.1*320 | 352 |
| AR41 |  | 1 |
| AS41 |  | 15, 20, 32 |
| AT41 |  | local |
| AW41 |  | 600V |
| B42 |  | Nameplate |
| C42 |  | 1 |
| D42 |  | 150 |
| E42 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,IF($J$8="",D42*C42,D42*C42*$J$8)) | 150 |
| AQ42 | 1.1*347 | 381.70000000000005 |
| AR42 |  | 1 |
| AS42 |  | 15,20,30,40 |
| AT42 |  | local |
| B43 |  | hinges |
| C43 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),8,4)*J8 | 8 |
| D43 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),200,80) | 200 |
| E43 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,IF($J$8="",D43*C43,D43*C43*$J$8)) | 1600 |
| AQ43 | 1.1*373 | 410.3 |
| AR43 |  | 1 |
| AS43 |  | 15,20,30,40 |
| AT43 |  | local |
| B44 |  | contingencies (mtls) |
| C44 |  | 1 |
| D44 | 0.2*E26 | 2830.9634506853 |
| E44 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),D44*C44,0)*J8 | 2830.9634506853 |
| AQ44 | AN44*3000 | 423.54476999999997 |
| AR44 |  | 1 |
| AS44 |  | 15,20,30,40 |
| AT44 |  | korea |
| B45 |  | SUB TOTAL |
| C45 |  | (blank) |
| D45 |  | (blank) |
| E45 | SUM(E29:E44) | 13267.771395753829 |
| AQ45 | AN45*3000 | 508.25372400000003 |
| AR45 |  | 1 |
| AS45 |  | 50 |
| AT45 |  | korea |
| B46 |  | METALCLAD FRAME |
| C46 |  | (blank) |
| D46 |  | (blank) |
| E46 | IF($B$5=$AS$26,IF($G$5=$AW$32,VLOOKUP($B$8,$BB$34:$BF$41,3,FALSE),IF($G$5=$AW$33,VLOOKUP($B$8,$BB$34:$BF$41,3,FALSE),IF($G$5=$AW$34,VLOOKUP($B$8,$BB$34:$BF$41,3,FALSE),VLOOKUP($B$8,$BB$34:$BF$41,4,FALSE)))),0) | 0 |
| AQ46 | AN46*3000 | 705.90795 |
| AR46 |  | 1 |
| AS46 |  | 60, 70, 75 |
| AT46 |  | korea |
| BB46 |  | CURRET TRANSFORMER |
| BC46 |  | PRICE |
| BE46 |  | ECB COMPUTATIONS |
| B47 |  | ENCLOSURE |
| C47 |  | (blank) |
| D47 |  | (blank) |
| E47 | IF($G$2=$AX$34,0,E45+E26) | 27422.58864918033 |
| AQ47 | AN47*3000 | 847.0895399999999 |
| AR47 |  | 1 |
| AS47 |  | 100 |
| AT47 |  | korea |
| BB47 |  | CT 10/5A |
| BC47 |  | 560 |
| B48 |  | CIRCUIT BREAKER |
| C48 |  | (blank) |
| D48 |  | (blank) |
| E48 | IF(OR($G$2=$AX$32,$G$2=$AX$33),$T$39*0.01,T39) | 0 |
| AQ48 | AN48*3000 | 1270.6343100000001 |
| AR48 |  | 1 |
| AS48 |  | 100, 125 |
| AT48 |  | korea |
| BB48 |  | CT 15/5A |
| BC48 |  | 560 |
| B49 |  | LUGS |
| C49 |  | (blank) |
| D49 |  | (blank) |
| E49 | IF($G$2=$AX$32,0,IF($B$5=$AS$28,V39*2,V39)) | 0 |
| AQ49 | AN49*3000 | 1411.8159 |
| AR49 |  | 1 |
| AS49 |  | 150 |
| AT49 |  | korea |
| BB49 |  | CT 20/5A |
| BC49 |  | 560 |
| BE49 |  | RATING |
| BF49 |  | MAIN BUSBAR |
| BG49 |  | H |
| BH49 |  | W |
| BI49 |  | D |
| BJ49 |  | COST OF LABOR |
| BK49 |  | MARK UP |
| B50 |  | BUSBAR |
| C50 |  | (blank) |
| D50 |  | (blank) |
| E50 | IF($B$5=$AS$28,0,U39) | 0 |
| AQ50 | AN50*3000 | 1694.1790799999999 |
| AR50 |  | 1 |
| AS50 |  | 175 |
| AT50 |  | korea |
| BB50 |  | CT 25/5A |
| BC50 |  | 560 |
| BE50 |  | 20A-100A SWING TYPE |
| BF50 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG50 | 100+J19+120 | 220 |
| BH50 | 90*2+K19 | 180 |
| BI50 | L19+50+40 | 90 |
| BJ50 | 0.4*(E50+E47) | 10969.035459672132 |
| BK50 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| B51 |  | ACCESSORIES |
| C51 |  | (blank) |
| D51 |  | (blank) |
| E51 | (E105+E72)*1.15 | 19334.535999999996 |
| AQ51 | AN51*3000 | 2117.7238500000003 |
| AR51 |  | 1 |
| AS51 |  | 200, 225 |
| AT51 |  | korea |
| BB51 |  | CT 30/5A |
| BC51 |  | 560 |
| BE51 |  | 20A-100A HINGED TYPE |
| BF51 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG51 | 100+J19+120 | 220 |
| BH51 | 90*2+K19 | 180 |
| BI51 | L19+50+40 | 90 |
| BJ51 | 0.4*(E50+E47) | 10969.035459672132 |
| BK51 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| B52 |  | COST COMPUTATION: |
| C52 |  | (blank) |
| D52 |  | (blank) |
| E52 |  | (blank) |
| AQ52 | AN52*3000 | 2823.6318 |
| AR52 |  | 1 |
| AS52 |  | 300 |
| AT52 |  | korea |
| BB52 |  | CT 50/5A |
| BC52 |  | 560 |
| BE52 |  | 125A-250A SWING TYPE |
| BF52 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG52 | 150+J19+150 | 300 |
| BH52 | 120*2+K19 | 240 |
| BI52 | L19+40+55 | 95 |
| BJ52 | 0.4*(E50+E47) | 10969.035459672132 |
| BK52 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| B53 |  | GRAND TOTAL |
| C53 |  | (blank) |
| D53 |  | (blank) |
| E53 | E47+E48+E49+E50+E46+E51 | 46757.124649180325 |
| AQ53 | AN53*3000 | 3388.3581599999998 |
| AR53 |  | 1 |
| AS53 |  | 350 |
| AT53 |  | korea |
| BB53 |  | CT 75/5A |
| BC53 |  | 560 |
| BE53 |  | 300A-400A |
| BF53 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG53 | 300*2+J19 | 600 |
| BH53 | 220*2+K19 | 440 |
| BI53 | L19+30+55+20 | 105 |
| BJ53 | 0.4*(E50+E47) | 10969.035459672132 |
| BK53 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| B54 |  | Cost of labor |
| C54 |  | (blank) |
| D54 |  | (blank) |
| E54 | IF($B$5=$AS$26,VLOOKUP($B$8,$BB$34:$BM$41,10,FALSE),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BN$26,6,FALSE),IF($B$5=$AS$25,VLOOKUP($B$8,$AS$15:$AY$21,7,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,6,FALSE))))) | 10969.035459672132 |
| AQ54 | AN54*3000 | 3529.53975 |
| AR54 |  | 1 |
| AS54 |  | 350 |
| AT54 |  | korea |
| BB54 |  | CT 100/5A |
| BC54 |  | 560 |
| BE54 |  | 500A-630A |
| BF54 | H19*(150+SUM(W21:W38)/2)*R19 | 0 |
| BG54 | 350*2+J19 | 700 |
| BH54 | 250*2+K19 | 500 |
| BI54 | L19+50+55+20 | 125 |
| BJ54 | 0.4*(E50+E47) | 10969.035459672132 |
| BK54 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| B55 |  | MARK UP |
| C55 |  | (blank) |
| D55 |  | (blank) |
| E55 | IF($B$5=$AS$26,IF(OR($G$5=$AW$32,$G$5=$AW$33,$G$5=$AW$34),VLOOKUP($B$8,$BB$34:$BM$41,11,FALSE),VLOOKUP($B$8,$BB$34:$BM$41,12,FALSE)),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BN$26,7,FALSE),IF($B$5=$AS$25,VLOOKUP($B$8,$AS$15:$AZ$21,8,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,7,FALSE))))) | 4113.388297377049 |
| AQ55 | AN55*3000 | 4235.447700000001 |
| AR55 |  | 1 |
| AS55 |  | 400 |
| AT55 |  | korea |
| BB55 |  | CT 150/5A |
| BC55 |  | 560 |
| BE55 |  | 800A-1600A |
| BF55 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG55 | 500*2+J19 | 1000 |
| BH55 | 300+J21*2+K19+300 | 600 |
| BI55 | L19+60+150 | 210 |
| BJ55 | 0.28*(E50+E47) | 7678.324821770493 |
| BK55 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| B56 |  | TOTAL |
| C56 |  | (blank) |
| D56 |  | (blank) |
| E56 | SUM(E53:E55) | 61839.5484062295 |
| AQ56 | AN56*3000 | 5647.2636 |
| AR56 |  | 1 |
| AS56 |  | 500, 600 |
| AT56 |  | korea |
| BB56 |  | CT 200/5A |
| BC56 |  | 560 |
| BE56 |  | 800A-1600A FREE STANDING |
| BF56 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG56 | 800*2+J19 | 1600 |
| BH56 | 300+J21*2+K19+300 | 600 |
| BI56 | L19+100+600 | 700 |
| BJ56 | 0.28*(E50+E47) | 7678.324821770493 |
| BK56 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| B57 |  | Commission 5% + 1% |
| C57 |  | (blank) |
| D57 |  | (blank) |
| E57 | E58-E56 | 3947.205217418901 |
| AQ57 | AN57*3000 | 7059.0795 |
| AR57 |  | 1 |
| AS57 |  | 700 |
| AT57 |  | korea |
| BB57 |  | CT 250/5A |
| BC57 |  | 560 |
| BE57 |  | 2000A-3200A FREE STANDING |
| BF57 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG57 | 900*2+J19 | 1800 |
| BH57 | 300*2+K19 | 600 |
| BI57 | L19+300+700 | 1000 |
| BJ57 | 0.28*(E50+E47) | 7678.324821770493 |
| BK57 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| B58 |  | SUB-TOTAL |
| C58 |  | (blank) |
| D58 |  | (blank) |
| E58 | E56/0.94 | 65786.7536236484 |
| AQ58 | AN58*3000 | 10165.074480000001 |
| AR58 |  | 1 |
| AS58 |  | 800, 1000 |
| AT58 |  | korea |
| BB58 |  | CT 300/5A |
| BC58 |  | 630 |
| BE58 |  | 4000A-6300A FREE STANDING |
| BF58 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG58 | 900*2+J19 | 1800 |
| BH58 | 300*2+K19+300 | 900 |
| BI58 | L19+250+700 | 950 |
| BJ58 | 0.28*(E50+E47) | 7678.324821770493 |
| BK58 | 0.15*E47+0.15*(E48+E49+E50) | 4113.388297377049 |
| B59 |  | SELLING |
| C59 |  | (blank) |
| D59 |  | 0.7 |
| E59 | E58/D59 | 93981.076605212 |
| AQ59 | AN59*3000 | 10588.619249999998 |
| AR59 |  | 1 |
| AS59 |  | 1000 |
| AT59 |  | korea |
| BB59 |  | CT 400/5A |
| BC59 |  | 750 |
| AQ60 | AN60*3000 | 11294.5272 |
| AR60 |  | 1 |
| AS60 |  | 1200 |
| AT60 |  | korea |
| BB60 |  | CT 500/5A |
| BC60 |  | 785 |
| B61 |  | METERING |
| C61 |  | QTY |
| D61 |  | UNIT |
| E61 |  | TOTAL |
| AQ61 | AN61*3000 | 14118.159 |
| AR61 |  | 1 |
| AS61 |  | 1500, 1600 |
| AT61 |  | korea |
| BB61 |  | CT 600/5A |
| BC61 |  | 900 |
| B62 |  | PM2120 |
| C62 |  | 1 |
| D62 |  | 15000 |
| E62 | D62*C62 | 15000 |
| AQ62 | AN62*3000 | 17647.69875 |
| AR62 |  | 1 |
| AS62 |  | 1600 |
| AT62 |  | korea |
| BB62 |  | CT 800/5A |
| BC62 |  | 1200 |
| B63 |  | CT |
| C63 |  | 3 |
| D63 | IFERROR(VLOOKUP($E$25,$BB$47:$BB$72:$BC$47:$BC$72,2,FALSE),0) | 560 |
| E63 | D63*C63 | 1680 |
| AQ63 | AN63*3000 | 28236.318 |
| AR63 |  | 2 |
| AS63 |  | 2500, 3000 |
| AT63 |  | korea |
| BB63 |  | CT 1000/5A |
| BC63 |  | 1300 |
| B64 |  | MCB |
| C64 |  | 1 |
| D64 |  | 820 |
| E64 | D64*C64 | 820 |
| AQ64 | AN64*3000 | 31765.857750000003 |
| AR64 |  | 3 |
| AS64 |  | 3200 |
| AT64 |  | korea |
| BB64 |  | CT 1200/5A |
| BC64 |  | 1500 |
| B65 |  | PT |
| C65 |  | 1 |
| D65 |  | 2500 |
| E65 | IF(OR($G$5=$AW$38,$G$5=$AW$39,$G$5=$AW$40,$G$5=$AW$41),D65*C65,0) | 0 |
| AQ65 | AN65*3000 | 42354.477 |
| AR65 |  | 3 |
| AS65 |  | 4000 |
| AT65 |  | korea |
| BB65 |  | CT 1500/5A |
| BC65 |  | 1850 |
| B66 |  | WIRING AND OTHERS |
| C66 |  | 1 |
| D66 |  | 1500 |
| E66 | D66*C66 | 1500 |
| AQ66 | AN66*3000 | 56472.636 |
| AR66 |  | 4 |
| AS66 |  | 5000 |
| AT66 |  | korea |
| BB66 |  | CT 1600/5A |
| BC66 |  | 2000 |
| B67 |  | TOTAL |
| C67 |  | (blank) |
| D67 |  | (blank) |
| E67 | SUM(E62:E66) | 19000 |
| AQ67 | AN67*3000 | 70590.795 |
| AR67 |  | 4 |
| AS67 |  | 6300 |
| AT67 |  | korea |
| BB67 |  | CT 2000/5A |
| BC67 |  | 2450 |
| B68 |  | (blank) |
| C68 |  | (blank) |
| D68 |  | (blank) |
| E68 |  | (blank) |
| BB68 |  | CT 2500/5A |
| BC68 |  | 2850 |
| B69 |  | ACESSORIES |
| C69 |  | QTY |
| D69 |  | UNIT |
| E69 |  | TOTAL |
| BB69 |  | CT 3000/5A |
| BC69 |  | 3400 |
| B70 |  | WITH OUT PILOT LIGHT |
| C70 |  | 1 |
| D70 | IF($B$70=$AJ$71,0,200) | 0 |
| E70 | D70*C70 | 0 |
| BB70 |  | CT 4000/5A |
| BC70 |  | 4000 |
| B71 | IF(AND($B$5=$AS$27,$E$12=$AO$85),"VIEWING GLASS",IF(AND($B$5=$AS$27,$E$12=$AO$86),"VIEWING GLASS",IF(AND($B$5=$AS$27,$E$12=$AO$87),"VIEWING GLASS",IF(AND($B$5=$AS$26,$E$12=$AO$85),"VIEWING GLASS",IF(AND($B$5=$AS$26,$E$12=$AO$86),"VIEWING GLASS",IF(AND($B$5=$AS$26,$E$12=$AO$87),"VIEWING GLASS",IF(OR($B$5=$AS$25,$B$5=$AS$28),IF(OR($E$12=$AO$85,$E$12=$AO$86,$E$12=$AO$87),IF($B$70=$AJ$70,"VIEWING GLASS"),"NO VIEWING GLASS")))))))) | NO VIEWING GLASS |
| C71 |  | 1 |
| D71 | IF($B$71="NO VIEWING GLASS",0,IF($B$71="VIEWING GLASS",IF(OR($B$8=$AS$15,$B$8=$BB$34,$B$8=$BH$20,$B$8=$BE$50,$B$8=$BE$51),750,IF($B$71="VIEWING GLASS",IF(OR($B$8=$AS$16,$B$8=$BH$21,$B$8=$BB$35,$B$8=$BE$52),1500,IF($B$71="VIEWING GLASS",IF(OR($B$8=$AS$17,$B$8=$AS$18,$B$8=$BH$22,$B$8=$BH$23,$B$8=$BB$36,$B$8=$BB$37,$B$8=$BE$53,$B$8=$BE$54),3000,IF($B$71="VIEWING GLASS",IF(OR($B$8=$AS$19,$B$8=$BH$24,$B$8=$BB$38,$B$8=$BE$55,$B$8=$BE$56),6000,9000))))))))) | 0 |
| E71 | D71*C71 | 0 |
| BB71 |  | CT 5000/5A |
| BC71 |  | 5200 |
| B72 |  | TOTAL |
| C72 |  | (blank) |
| D72 |  | (blank) |
| E72 | SUM(E70:E71) | 0 |
| BB72 |  | CT 6000/5A |
| BC72 |  | 5800 |
| B73 |  | (blank) |
| C73 |  | (blank) |
| D73 |  | (blank) |
| E73 |  | (blank) |
| B74 |  | ACCESSORIES & OTHERS |
| C74 |  | QTY |
| D74 |  | UNIT |
| E74 |  | TOTAL |
| AS74 |  | WYE-DELTA CONNECTION |
| B75 |  | MAGNETIC CONTACTOR |
| C75 | IF($N$6=$AS$74,3,1) | 3 |
| D75 |  | (blank) |
| E75 | D75*C75 | 0 |
| AS75 |  | DIRECT ON LINE CONNECTION |
| B76 |  | THERMAL OVERLOAD RELAY |
| C76 |  | 1 |
| D76 |  | (blank) |
| E76 | D76*C76 | 0 |
| B77 |  | MCB 6A, 2P |
| C77 |  | 1 |
| D77 |  | 600 |
| E77 | D77*C77 | 600 |
| B78 |  | OVER & UNDER VOLTAGE RELAY  AVR-165 |
| C78 |  | 1 |
| D78 |  | 3150 |
| E78 | D78*C78 | 3150 |
| B79 |  | ON DELAY TIMER 220V |
| C79 |  | 1 |
| D79 |  | 840 |
| E79 | D79*C79 | 840 |
| B80 |  | MR4 CONTACTOR |
| C80 |  | 1 |
| D80 |  | 742.14 |
| E80 | D80*C80 | 742.14 |
| B81 |  | AUXILLIARY CONTACT BLOCK |
| C81 |  | 4 |
| D81 |  | 217 |
| E81 | D81*C81 | 868 |
| Z81 |  | (blank) |
| B82 |  | PILOT LIGHT ( RED, GREEN, YELLOW ) |
| C82 |  | 3 |
| D82 |  | 59.49999999999999 |
| E82 | D82*C82 | 178.49999999999997 |
| Z82 |  | (blank) |
| B83 |  | PUSH BUTTON ( RED, GREEN ) |
| C83 |  | 2 |
| D83 |  | 70 |
| E83 | D83*C83 | 140 |
| Z83 |  | (blank) |
| B84 |  | KEY SWITCH ( 2 POSITION ) |
| C84 |  | 1 |
| D84 |  | 196 |
| E84 | D84*C84 | 196 |
| Z84 |  | (blank) |
| AQ84 | VLOOKUP($E$12,$AO$84:$AP$87,2,FALSE) | 13462000 |
| AR84 |  | NEMA 1 |
| AS84 | 0 | 0 |
| AT84 | VLOOKUP($E$12,$AR$84:$AS$87,2,FALSE) | 0 |
| B85 |  | SELECTOR SWITCH ( 3 POSITION ) |
| C85 |  | 1 |
| D85 |  | 98 |
| E85 | D85*C85 | 98 |
| Z85 |  | (blank) |
| AR85 |  | NEMA 12 |
| AS85 | C29*D29 | 1100 |
| B86 |  | WIRING & OTHERS |
| C86 |  | 1 |
| D86 |  | 10000 |
| E86 | D86*C86 | 10000 |
| Z86 |  | (blank) |
| AR86 |  | NEMA 3R |
| AS86 | AS85 | 1100 |
| B87 |  | (blank) |
| C87 |  | 1 |
| D87 |  | 0 |
| E87 | D87*C87 | 0 |
| Z87 |  | (blank) |
| AR87 |  | NEMA 4X |
| AS87 | AS86 | 1100 |
| B88 |  | (blank) |
| C88 |  | 1 |
| D88 |  | 0 |
| E88 | D88*C88 | 0 |
| Z88 | IF($E$12=$AO$85,", w/ rubber,",IF($E$12=$AO$84,",",", w/ canopy, w/ rubber,")) | , |
| B89 |  | (blank) |
| C89 |  | 1 |
| D89 |  | 0 |
| E89 | D89*C89 | 0 |
| Z89 | IF(OR($G$5=$AW$36,$G$5=$AW$37,$G$5=$AW$35),"w/ neutral bus, w/ grounding bus", "w/ grounding bus") | w/ neutral bus, w/ grounding bus |
| B90 |  | (blank) |
| C90 |  | 1 |
| D90 |  | 0 |
| E90 | D90*C90 | 0 |
| Z90 | IF(OR($D$21=$AJ$26,$D$21=$AJ$27,$D$21=$AJ$28),"Hairline finished","powder coated finished") | powder coated finished |
| B91 |  | (blank) |
| C91 |  | 1 |
| D91 |  | 0 |
| E91 | D91*C91 | 0 |
| Z91 |  | PANELBOARD |
| B92 |  | (blank) |
| C92 |  | 1 |
| D92 |  | 0 |
| E92 | D92*C92 | 0 |
| Z92 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&" complete w/ universal lugs." | Fabricated and assembled in NEMA 1 enclosure using G.I. 2.0mm ( ga # 14 ), w/ neutral bus, w/ grounding bus, w/ baseplate, w/ deadfront, powder coated finished complete w/ universal lugs. |
| B93 |  | (blank) |
| C93 |  | 1 |
| D93 |  | 0 |
| E93 | D93*C93 | 0 |
| Z93 |  | (blank) |
| B94 |  | (blank) |
| C94 |  | 1 |
| D94 |  | 0 |
| E94 | D94*C94 | 0 |
| Z94 |  | (blank) |
| B95 |  | (blank) |
| C95 |  | 1 |
| D95 |  | 0 |
| E95 | D95*C95 | 0 |
| Z95 |  | ATS |
| B96 |  | (blank) |
| C96 |  | 1 |
| D96 |  | 0 |
| E96 | D96*C96 | 0 |
| Z96 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ intelligence system, w/ pilot light, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&", complete w/ universal lugs." | Fabricated and assembled in NEMA 1 enclosure using G.I. 2.0mm ( ga # 14 ), w/ intelligence system, w/ pilot light, w/ neutral bus, w/ grounding bus, w/ baseplate, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| B97 |  | (blank) |
| C97 |  | 1 |
| D97 |  | 0 |
| E97 | D97*C97 | 0 |
| Z97 |  | (blank) |
| B98 |  | (blank) |
| C98 |  | 1 |
| D98 |  | 0 |
| E98 | D98*C98 | 0 |
| Z98 |  | (blank) |
| B99 |  | (blank) |
| C99 |  | 1 |
| D99 |  | 0 |
| E99 | D99*C99 | 0 |
| Z99 |  | (blank) |
| B100 |  | (blank) |
| C100 |  | 1 |
| D100 |  | 0 |
| E100 | D100*C100 | 0 |
| Z100 |  | MTS |
| B101 |  | (blank) |
| C101 |  | 1 |
| D101 |  | 0 |
| E101 | D101*C101 | 0 |
| Z101 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ mechanical interlock, w/ pilot light, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&", complete w/ universal lugs." | Fabricated and assembled in NEMA 1 enclosure using G.I. 2.0mm ( ga # 14 ), w/ mechanical interlock, w/ pilot light, w/ neutral bus, w/ grounding bus, w/ baseplate, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| B102 |  | (blank) |
| C102 |  | 1 |
| D102 |  | 0 |
| E102 | D102*C102 | 0 |
| Z102 |  | (blank) |
| B103 |  | (blank) |
| C103 |  | 1 |
| D103 |  | 0 |
| E103 | D103*C103 | 0 |
| Z103 |  | (blank) |
| B104 |  | (blank) |
| C104 |  | 1 |
| D104 |  | 0 |
| E104 | D104*C104 | 0 |
| Z104 |  | FREE STANDING |
| B105 |  | TOTAL |
| C105 |  | (blank) |
| D105 |  | (blank) |
| E105 | SUM(E75:E104) | 16812.64 |
| Z105 |  | PANELBOARD |
| B106 |  | (blank) |
| C106 |  | (blank) |
| D106 |  | (blank) |
| E106 |  | (blank) |
| Z106 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ extension bus, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&" complete w/ universal lugs." | Fabricated and assembled in NEMA 1 enclosure using G.I. 2.0mm ( ga # 14 ), w/ extension bus, w/ neutral bus, w/ grounding bus, w/ baseplate, w/ deadfront, powder coated finished complete w/ universal lugs. |
| Z107 |  | (blank) |
| Z108 |  | (blank) |
| Z109 |  | ATS |
| Z110 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ intelligence system, w/ pilot light, w/ extensions bus, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&", complete w/ universal lugs." | Fabricated and assembled in NEMA 1 enclosure using G.I. 2.0mm ( ga # 14 ), w/ intelligence system, w/ pilot light, w/ extensions bus, w/ neutral bus, w/ grounding bus, w/ baseplate, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| Z111 |  | (blank) |
| Z112 |  | (blank) |
| Z113 |  | (blank) |
| Z114 |  | MTS |
| Z115 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ mechanical interlock, w/ pilot light, w/ extension bus, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&", complete w/ universal lugs." | Fabricated and assembled in NEMA 1 enclosure using G.I. 2.0mm ( ga # 14 ), w/ mechanical interlock, w/ pilot light, w/ extension bus, w/ neutral bus, w/ grounding bus, w/ baseplate, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| Z116 |  | (blank) |

## LCP

| Cell | Original formula | Cached sample |
| --- | --- | --- |
| B12 |  | H |
| C12 | IF($B$5=$AS$25,VLOOKUP(B8,AS15:AV21,2,FALSE),IF($B$5=$AS$26,VLOOKUP(B8,$BB$34:$BJ$41,7,FALSE),IF($B$5=$AS$27,VLOOKUP(B8,$BH$20:$BL$26,3,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,3,FALSE),0))))+500 | 850 |
| D12 |  | MM |
| E12 |  | NEMA 3R |
| B13 |  | W |
| C13 | IF($B$5=$AS$25,VLOOKUP(B8,AS15:AV21,3,FALSE),IF($B$5=$AS$26,VLOOKUP(B8,$BB$34:$BJ$41,8,FALSE),IF($B$5=$AS$27,VLOOKUP(B8,$BH$20:$BL$26,4,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,4,FALSE),0))))+300 | 540 |
| D13 |  | MM |
| E13 |  | (blank) |
| B14 |  | D |
| C14 | IF($B$5=$AS$25,VLOOKUP(B8,AS15:AV21,4,FALSE),IF($B$5=$AS$26,VLOOKUP(B8,$BB$34:$BJ$41,9,FALSE),IF($B$5=$AS$27,VLOOKUP(B8,$BH$20:$BL$26,5,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,5,FALSE),0))))+150 | 240 |
| D14 |  | MM |
| E14 |  | (blank) |
| AS15 |  | 15A-100A |
| AT15 | SUM(W21:W38)/2+150+J19+70+130 | 350 |
| AU15 | 120+J21*2+K19+120 | 240 |
| AV15 | L19+50+40 | 90 |
| AW15 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| AX15 | 150*R21*H21*G21 | 0 |
| AY15 | 0.4*(E47+E50) | 3138.8516521160977 |
| AZ15 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| AQ16 |  | WT/mm2 |
| AS16 |  | 125A-250A |
| AT16 | SUM(W21:W38)/2+200+J19+50+130 | 380 |
| AU16 | 120+J21*2+K19+120 | 240 |
| AV16 | L19+40+55 | 95 |
| AW16 | H19*(220+SUM(W21:W38)/2)*R19 | 0 |
| AX16 | 200*R21*H21*G21 | 0 |
| AY16 | 0.4*(E47+E50) | 3138.8516521160977 |
| AZ16 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| BB16 |  | METALCLAD ELECTRIC CORPORATION |
| BH16 |  | MTS COMPUTATIONS |
| B17 |  | BODY (MM2) |
| C17 | (C12*C14)*2+(C12*C13)*2+2*(C13*C14) | 1585200 |
| D17 |  | (blank) |
| E17 |  | (blank) |
| Z17 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),$Z$80,IF($B$5=$AS$26,IF(OR(B8=BB38,B8=BB39,B8=BB40),Z110,Z96),IF($B$5=$AS$27,IF(OR(B8=BH24,B8=BH25,B8=BH26),Z115,Z101),IF(OR(B8=AS20,B8=AS21,B8=AS19,B8=BE55,B8=BE56,B8=BE57,B8=BE58),Z106,Z92)))) | Fabricated and assembled in NEMA 3R enclosure using G.I. 1.5mm ( ga # 16 ), w/ neutral bus, w/ grounding bus, w/ canopy, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished complete w/ universal lugs. |
| AA17 |  | (blank) |
| AB17 |  | (blank) |
| AC17 |  | (blank) |
| AD17 |  | (blank) |
| AE17 |  | (blank) |
| AF17 |  | (blank) |
| AG17 |  | (blank) |
| AQ17 | AP17/AK17 | 9.722222222222223e-06 |
| AS17 |  | 300A-400A |
| AT17 | SUM(W21:W38)/2+250+J19+50+150 | 450 |
| AU17 | 200+J21*2+K19+200 | 400 |
| AV17 | L19+30+55+20 | 105 |
| AW17 | H19*(220+SUM(W21:W38)/2)*R19 | 0 |
| AX17 | 240*R21*H21*G21 | 0 |
| AY17 | 0.4*(E47+E50) | 3138.8516521160977 |
| AZ17 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| B18 |  | Dead Front (MM2) |
| C18 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,C12*C13) | 459000 |
| D18 |  | (blank) |
| E18 |  | (blank) |
| Z18 |  | (blank) |
| AA18 |  | (blank) |
| AB18 |  | (blank) |
| AC18 |  | (blank) |
| AD18 |  | (blank) |
| AE18 |  | (blank) |
| AF18 |  | (blank) |
| AG18 |  | (blank) |
| AQ18 | AP18/AK18 | 9.722222222222223e-06 |
| AS18 |  | 500A-600A |
| AT18 | SUM(W21:W38)/2+300+J19+50+170 | 520 |
| AU18 | 250+J21*2+K19+250 | 500 |
| AV18 | L19+50+55+20 | 125 |
| AW18 | H19*(220+SUM(W21:W38)/2)*R19 | 0 |
| AX18 | 240*R21*H21*G21 | 0 |
| AY18 | 0.4*(E47+E50) | 3138.8516521160977 |
| AZ18 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| BB18 |  | ATS WITH ENCLOSURE, WITH INTELLIGENCE SYSTEM |
| BE18 |  | APRIL 2011 PRICE LIST |
| B19 |  | ACRYLYC DEADFRONT |
| C19 | C12*C13 | 459000 |
| D19 |  | (blank) |
| E19 |  | (blank) |
| G19 | IF(OR($B$5=AS26,$B$5=AS27),2,1) | 1 |
| H19 |  | (blank) |
| I19 |  | (blank) |
| J19 |  | (blank) |
| K19 |  | (blank) |
| L19 |  | (blank) |
| M19 |  | (blank) |
| N19 |  | (blank) |
| O19 |  | (blank) |
| P19 |  | (blank) |
| Q19 |  | (blank) |
| R19 |  | (blank) |
| S19 |  | (blank) |
| T19 | VLOOKUP($B$5,$AS$25:$AU$30,3,FALSE) | 0 |
| U19 | IF($B$5=$AS$25,VLOOKUP($B$8,$AS$15:$AX$21,5,FALSE),IF($B$5=$AS$26,VLOOKUP($B$8,$BB$34:$BG$41,6,FALSE),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BL$26,2,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,2,FALSE),0)))) | 0 |
| V19 | VLOOKUP($B$5,$AS$25:$AS$28:$AS$25:$AU$28,2,FALSE) | 0 |
| W19 | K19 | 0 |
| X19 | T19+U19+V19 | 0 |
| Z19 |  | (blank) |
| AA19 |  | (blank) |
| AB19 |  | (blank) |
| AC19 |  | (blank) |
| AD19 |  | (blank) |
| AE19 |  | (blank) |
| AF19 |  | (blank) |
| AG19 |  | (blank) |
| AQ19 | AP19/AK19 | 1.0069444444444445e-05 |
| AS19 |  | 700A-1600A |
| AT19 | SUM(W21:W38)/2+500+J19+100+300 | 900 |
| AU19 | 300+J21*2+K19+300 | 600 |
| AV19 | L19+100+600 | 700 |
| AW19 | H19*(220+SUM(W21:W38)/1)*R19 | 0 |
| AX19 | 300*R21*H21*G21 | 0 |
| AY19 | 0.4*(E47+E50) | 3138.8516521160977 |
| AZ19 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| BB19 |  | RATING |
| BC19 |  | CAT. # |
| BD19 |  | PRICE 220V |
| BE19 |  | PRICE 480V |
| BF19 |  | ENCLOSURE SIZE |
| BH19 |  | RATING |
| BI19 |  | MAIN BUSBAR |
| BJ19 |  | H |
| BK19 |  | W |
| BL19 |  | D |
| BM19 |  | COST OF LABOR |
| BN19 |  | MARK UP |
| BO19 |  | MECHANICAL INT |
| BP19 |  | BUSBAR |
| B20 |  | CANOPY |
| C20 | (165+C13)*(65+C13) | 426525 |
| D20 |  | (blank) |
| E20 |  | (blank) |
| G20 |  | BRANCHES |
| H20 |  | (blank) |
| I20 |  | (blank) |
| J20 |  | (blank) |
| K20 |  | (blank) |
| L20 |  | (blank) |
| M20 |  | (blank) |
| N20 |  | (blank) |
| O20 |  | (blank) |
| P20 |  | (blank) |
| Q20 |  | (blank) |
| R20 |  | (blank) |
| S20 |  | (blank) |
| T20 |  | (blank) |
| U20 |  | (blank) |
| V20 |  | (blank) |
| W20 |  | (blank) |
| X20 |  | (blank) |
| Z20 | IF($B$5=$AS$28,"RATING :","MAIN :") | MAIN : |
| AA20 | G19 | 1 |
| AB20 | IF(I19="","",I19) | (blank) |
| AC20 | IF(H19=3,"3P",IF(H19=2,"2P",IF(H19=1,"1P",IF(H19=4,"4P","")))) | (blank) |
| AD20 | IF(AC20="1P","230V",G5) | 400V |
| AE20 | IF($AF$20="","",IF(OR(AD20=$AW$32,AD20=$AW$33,AD20=$AW$34),N19,O19)) | (blank) |
| AF20 | IF(AG20="","",VLOOKUP(AG20,$M$45:$T$2693,8,FALSE)) | (blank) |
| AG20 | IF(M19="","",M19) | (blank) |
| AQ20 | AP20/AK20 | 1.388888888888889e-05 |
| AS20 |  | 2000A-3200A |
| AT20 | SUM(W21:W38)/1+500+J19+200+400 | 1100 |
| AU20 | 400+K19+250 | 650 |
| AV20 | L19+250+700 | 950 |
| AW20 | H19*(2000+SUM(W21:W38)/1)*R19 | 0 |
| AX20 | 500*R21*H21*G21 | 0 |
| AY20 | 0.4*(E47+E50) | 3138.8516521160977 |
| AZ20 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| BB20 |  | 60AT/60AF |
| BC20 |  | EZD |
| BD20 |  | 30240 |
| BE20 |  | 36540 |
| BF20 |  | 23" X 20" X 12" |
| BH20 |  | 20A-100A |
| BI20 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BJ20 | SUM(W21:W38)/2+240+J19+70+130 | 440 |
| BK20 | 100+K19+50+K19+100 | 250 |
| BL20 | L19+50+40 | 90 |
| BM20 | 0.4*(E47+E50) | 3138.8516521160977 |
| BN20 | 0.2*E47+0.15*(E48+E49+E50) | 1569.4258260580489 |
| BO20 |  | 200 |
| BP20 | 150*R21*H21*G21 | 0 |
| BQ20 |  | BRANCES BUSBAR |
| B21 |  | Cover (MM2) |
| C21 | C12*C13 | 459000 |
| D21 | IF($E$12=$AO$87,IF(OR(B8=AS19,B8=AS20,B8=AS21,B8=BH24,B8=BH25,B8=BH26,B8=BB38,B8=BB40,B8=BB39,B8=BE55,B8=BE56,B8=BE57,B8=BE58),AJ102,AJ101),IF(OR(B8=AS19,B8=AS20,B8=AS21,B8=BH24,B8=BH25,B8=BH26,B8=BB38,B8=BB40,B8=BB39,B8=BE55,B8=BE56,B8=BE57,B8=BE58),AJ95,AJ94)) | G.I. 1.5mm ( ga # 16 ) |
| E21 |  | (blank) |
| G21 |  | (blank) |
| H21 |  | (blank) |
| I21 |  | (blank) |
| J21 |  | (blank) |
| K21 |  | (blank) |
| L21 |  | (blank) |
| M21 |  | (blank) |
| N21 |  | (blank) |
| O21 |  | (blank) |
| P21 |  | (blank) |
| Q21 |  | (blank) |
| R21 |  | (blank) |
| S21 |  | (blank) |
| T21 | Q21*G21 | 0 |
| U21 | IF($B$5=$AS$25,VLOOKUP($B$8,AS15:$AX$21,6,FALSE),IF($B$5=$AS$26,IF(OR($G$5=$AW$32,$G$5=$AW$33,$G$5=$AW$34,$G$5=$AW$38,$G$5=$AW$39,$G$5=$AW$40,$G$5=$AW$41),VLOOKUP($B$8,$BB$34:$BO$40,13,FALSE),VLOOKUP($B$8,$BB$34:$BO$40,14,FALSE)),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BP$26,9,FALSE)))) | 0 |
| V21 | S21*G21 | 0 |
| W21 | K21*G21 | 0 |
| X21 | T21+U21+V21 | 0 |
| Z21 |  | BRANCHES : |
| AA21 | IF(G21="","",G21) | (blank) |
| AB21 | IF(I21="","",I21) | (blank) |
| AC21 | IF(H21=3,"3P",IF(H21=2,"2P",IF(H21=1,"1P",IF(H21=4,"4P","")))) | (blank) |
| AD21 | IF(AC21="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE21 | IF(AF21="","",IF(OR(AD21=$AW$32,AD21=$AW$33,AD21=$AW$34),N21,O21)) | (blank) |
| AF21 | IFERROR(IF(AG21="","",VLOOKUP(AG21,$M$45:$T$2693,8,FALSE)),AF20) | (blank) |
| AG21 | IF(M21="","",M21) | (blank) |
| AQ21 | AP21/AK21 | 1.5972222222222224e-05 |
| AS21 |  | 4000A-6000A |
| AT21 | SUM(W21:W38)/1+600+J19+200+400 | 1200 |
| AU21 | 500+K19+250 | 750 |
| AV21 | L19+250+700 | 950 |
| AW21 | H19*(2000+SUM(W21:W38)/1)*R19 | 0 |
| AX21 | 500*R21*H21*G21 | 0 |
| AY21 | 0.4*(E47+E50) | 3138.8516521160977 |
| AZ21 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| BB21 |  | 225AF |
| BC21 |  | EZD, FEV |
| BD21 |  | 34419 |
| BE21 |  | 40719 |
| BF21 |  | 23" X 20" X 12" |
| BH21 |  | 125A-250A |
| BI21 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BJ21 | SUM(W21:W38)/2+270+J19+165 | 435 |
| BK21 | 100+K19+50+K19+100 | 250 |
| BL21 | L19+40+55 | 95 |
| BM21 | 0.4*(E47+E50) | 3138.8516521160977 |
| BN21 | 0.2*E47+0.15*(E48+E49+E50) | 1569.4258260580489 |
| BO21 |  | 200 |
| BP21 | 200*R21*H21*G21 | 0 |
| BQ21 | IF(H21=4, "1250", "1150")*G21 | 0 |
| B22 |  | BASE PLATE |
| C22 | C12*80*2 | 136000 |
| D22 |  | (blank) |
| E22 |  | (blank) |
| G22 |  | (blank) |
| H22 |  | (blank) |
| I22 |  | (blank) |
| J22 |  | (blank) |
| K22 |  | (blank) |
| L22 |  | (blank) |
| M22 |  | (blank) |
| N22 |  | (blank) |
| O22 |  | (blank) |
| P22 |  | (blank) |
| Q22 |  | (blank) |
| R22 |  | (blank) |
| S22 |  | (blank) |
| T22 | Q22*G22 | 0 |
| U22 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R22*H22,IF($B$8=$BH$21,200*R22*H22,IF($B$8=$BH$22,200*R22*H22,IF($B$8=$BH$23,240*R22*H22,IF($B$8=$BH$24,300*R22*H22,IF($B$8=$BH$25,500*R22*H22,IF($B$8=$BH$26,(BQ22*R22*H22),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R22*H22,IF($B$8=$AS$16,200*R22*H22,IF($B$8=$AS$17,240*R22*H22,IF($B$8=$AS$18,240*R22*H22,IF($B$8=$AS$19,300*R22*H22,IF($B$8=$AS$20,500*R22*H22,IF($B$8=$AS$21,500*R22*H22,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R22*H22,IF($B$8=$BB$35,200*R22*H22,IF($B$8=$BB$36,240*R22*H22,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R22*H22,IF($G$5=$AW$33,240*R22*H22,IF($G$5=$AW$34,240*R22*H22,200*R22*H22))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R22*H22,IF($G$5=$AW$33,240*R22*H22,IF($G$5=$AW$34,240*R22*H22,600/2*R22*H22))),IF($B$8=$BB$39,600/2*R22*H22,IF($B$8=$BB$40,600/2*R22*H22,0))))))))))*G22 | 0 |
| V22 | S22*G22 | 0 |
| W22 | K22*G22 | 0 |
| X22 | T22+U22+V22 | 0 |
| Z22 |  | (blank) |
| AA22 | IF(G22="","",G22) | (blank) |
| AB22 | IF(I22="","",I22) | (blank) |
| AC22 | IF(H22=3,"3P",IF(H22=2,"2P",IF(H22=1,"1P",IF(H22=4,"4P","")))) | (blank) |
| AD22 | IF(AC22="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE22 | IF(AF22="","",IF(OR(AD22=$AW$32,AD22=$AW$33,AD22=$AW$34),N22,O22)) | (blank) |
| AF22 | IFERROR(IF(AG22="","",VLOOKUP(AG22,$M$45:$T$2693,8,FALSE)),AF21) | (blank) |
| AG22 | IF(M22="","",M22) | (blank) |
| AQ22 | AP22/AK22 | 2.013888888888889e-05 |
| BB22 |  | 400AF |
| BC22 |  | NBD, THJK |
| BD22 |  | 46200 |
| BE22 |  | 52500 |
| BF22 |  | 38" X 28" X 15" |
| BH22 |  | 300A-400A |
| BI22 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BJ22 | SUM(W21:W38)/2+250+J19+380 | 630 |
| BK22 | 100+K19+50+K19+100 | 250 |
| BL22 | L19+30+55+50 | 135 |
| BM22 | 0.4*(E47+E50) | 3138.8516521160977 |
| BN22 | 0.2*E47+0.15*(E48+E49+E50) | 1569.4258260580489 |
| BO22 |  | 300 |
| BP22 | 200*R21*H21*G21 | 0 |
| BQ22 | IF(H22=4, "1250", "1150")*G22 | 0 |
| B23 |  | TOTAL AREA (MM2) |
| C23 | AQ84 | 3065725 |
| D23 | VLOOKUP($D$21,$AJ$91:$AM$111,4,FALSE) | 0.0007927976350443429 |
| E23 | IF($J$8="",D23*C23,D23*C23*J8) | 2430.499529696318 |
| G23 |  | (blank) |
| H23 |  | (blank) |
| I23 |  | (blank) |
| J23 |  | (blank) |
| K23 |  | (blank) |
| L23 |  | (blank) |
| M23 |  | (blank) |
| N23 |  | (blank) |
| O23 |  | (blank) |
| P23 |  | (blank) |
| Q23 |  | (blank) |
| R23 |  | (blank) |
| S23 |  | (blank) |
| T23 | Q23*G23 | 0 |
| U23 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R23*H23,IF($B$8=$BH$21,200*R23*H23,IF($B$8=$BH$22,200*R23*H23,IF($B$8=$BH$23,240*R23*H23,IF($B$8=$BH$24,300*R23*H23,IF($B$8=$BH$25,500*R23*H23,IF($B$8=$BH$26,(BQ23*R23*H23),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R23*H23,IF($B$8=$AS$16,200*R23*H23,IF($B$8=$AS$17,240*R23*H23,IF($B$8=$AS$18,240*R23*H23,IF($B$8=$AS$19,300*R23*H23,IF($B$8=$AS$20,500*R23*H23,IF($B$8=$AS$21,500*R23*H23,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R23*H23,IF($B$8=$BB$35,200*R23*H23,IF($B$8=$BB$36,240*R23*H23,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R23*H23,IF($G$5=$AW$33,240*R23*H23,IF($G$5=$AW$34,240*R23*H23,200*R23*H23))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R23*H23,IF($G$5=$AW$33,240*R23*H23,IF($G$5=$AW$34,240*R23*H23,600/2*R23*H23))),IF($B$8=$BB$39,600/2*R23*H23,IF($B$8=$BB$40,600/2*R23*H23,0))))))))))*G23 | 0 |
| V23 | S23*G23 | 0 |
| W23 | K23*G23 | 0 |
| X23 | T23+U23+V23 | 0 |
| Z23 |  | (blank) |
| AA23 | IF(G23="","",G23) | (blank) |
| AB23 | IF(I23="","",I23) | (blank) |
| AC23 | IF(H23=3,"3P",IF(H23=2,"2P",IF(H23=1,"1P",IF(H23=4,"4P","")))) | (blank) |
| AD23 | IF(AC23="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE23 | IF(AF23="","",IF(OR(AD23=$AW$32,AD23=$AW$33,AD23=$AW$34),N23,O23)) | (blank) |
| AF23 | IFERROR(IF(AG23="","",VLOOKUP(AG23,$M$45:$T$2693,8,FALSE)),AF22) | (blank) |
| AG23 | IF(M23="","",M23) | (blank) |
| AQ23 | AP23/AK23 | 2.013888888888889e-05 |
| BB23 |  | 600AF |
| BC23 |  | NBD, THJK |
| BD23 |  | 51397.5 |
| BE23 |  | 57697 |
| BF23 |  | 38" X 28" X 15" |
| BH23 |  | 500A-600A |
| BI23 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BJ23 | SUM(W21:W38)/2+300+J19+445 | 745 |
| BK23 | 100+K19+50+K19+100 | 250 |
| BL23 | L19+50+55+40 | 145 |
| BM23 | 0.4*(E47+E50) | 3138.8516521160977 |
| BN23 | 0.2*E47+0.15*(E48+E49+E50) | 1569.4258260580489 |
| BO23 |  | 500 |
| BP23 | 240*R21*H21*G21 | 0 |
| BQ23 | IF(H23=4, "1250", "1150")*G23 | 0 |
| B24 |  | TOTAL AREA (IN2) |
| C24 | 0.001548*C23 | 4745.7423 |
| D24 |  | (blank) |
| E24 |  | (blank) |
| G24 |  | (blank) |
| H24 |  | (blank) |
| I24 |  | (blank) |
| J24 |  | (blank) |
| K24 |  | (blank) |
| L24 |  | (blank) |
| M24 |  | (blank) |
| N24 |  | (blank) |
| O24 |  | (blank) |
| P24 |  | (blank) |
| Q24 |  | (blank) |
| R24 |  | (blank) |
| S24 |  | (blank) |
| T24 | Q24*G24 | 0 |
| U24 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R24*H24,IF($B$8=$BH$21,200*R24*H24,IF($B$8=$BH$22,200*R24*H24,IF($B$8=$BH$23,240*R24*H24,IF($B$8=$BH$24,300*R24*H24,IF($B$8=$BH$25,500*R24*H24,IF($B$8=$BH$26,(BQ24*R24*H24),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R24*H24,IF($B$8=$AS$16,200*R24*H24,IF($B$8=$AS$17,240*R24*H24,IF($B$8=$AS$18,240*R24*H24,IF($B$8=$AS$19,300*R24*H24,IF($B$8=$AS$20,500*R24*H24,IF($B$8=$AS$21,500*R24*H24,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R24*H24,IF($B$8=$BB$35,200*R24*H24,IF($B$8=$BB$36,240*R24*H24,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R24*H24,IF($G$5=$AW$33,240*R24*H24,IF($G$5=$AW$34,240*R24*H24,200*R24*H24))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R24*H24,IF($G$5=$AW$33,240*R24*H24,IF($G$5=$AW$34,240*R24*H24,600/2*R24*H24))),IF($B$8=$BB$39,600/2*R24*H24,IF($B$8=$BB$40,600/2*R24*H24,0))))))))))*G24 | 0 |
| V24 | S24*G24 | 0 |
| W24 | K24*G24 | 0 |
| X24 | T24+U24+V24 | 0 |
| Z24 |  | (blank) |
| AA24 | IF(G24="","",G24) | (blank) |
| AB24 | IF(I24="","",I24) | (blank) |
| AC24 | IF(H24=3,"3P",IF(H24=2,"2P",IF(H24=1,"1P",IF(H24=4,"4P","")))) | (blank) |
| AD24 | IF(AC24="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE24 | IF(AF24="","",IF(OR(AD24=$AW$32,AD24=$AW$33,AD24=$AW$34),N24,O24)) | (blank) |
| AF24 | IFERROR(IF(AG24="","",VLOOKUP(AG24,$M$45:$T$2693,8,FALSE)),AF23) | (blank) |
| AG24 | IF(M24="","",M24) | (blank) |
| AQ24 | AP24/AK24 | 2.013888888888889e-05 |
| AS24 |  | DESCRIPTION |
| AT24 |  | MAIN LUGS |
| AU24 |  | BREAKER |
| BB24 |  | 800AF |
| BC24 |  | MAL, NS, THKMA |
| BD24 |  | 66066 |
| BE24 |  | 72366 |
| BF24 |  | 62" X 38" X 18" |
| BH24 |  | 700A-1200A |
| BI24 | H19*(1200+SUM(W21:W38)/1)*R19 | 0 |
| BJ24 | SUM(W21:W38)/2+500+J19+1000 | 1500 |
| BK24 | 200+K19+200+K19+200 | 600 |
| BL24 | L19+200+700 | 900 |
| BM24 | 0.28*(E47+E50) | 2197.1961564812686 |
| BN24 | 0.2*E47+0.15*(E48+E49+E50) | 1569.4258260580489 |
| BO24 |  | 800 |
| BP24 | 300*R21*H21*G21 | 0 |
| BQ24 | IF(H24=4, "1250", "1150")*G24 | 0 |
| B25 |  | METERING >>>> |
| C25 |  | (blank) |
| D25 |  | (blank) |
| E25 |  | CT 50/5A |
| G25 |  | (blank) |
| H25 |  | (blank) |
| I25 |  | (blank) |
| J25 |  | (blank) |
| K25 |  | (blank) |
| L25 |  | (blank) |
| M25 |  | (blank) |
| N25 |  | (blank) |
| O25 |  | (blank) |
| P25 |  | (blank) |
| Q25 |  | (blank) |
| R25 |  | (blank) |
| S25 |  | (blank) |
| T25 | Q25*G25 | 0 |
| U25 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R25*H25,IF($B$8=$BH$21,200*R25*H25,IF($B$8=$BH$22,200*R25*H25,IF($B$8=$BH$23,240*R25*H25,IF($B$8=$BH$24,300*R25*H25,IF($B$8=$BH$25,500*R25*H25,IF($B$8=$BH$26,(BQ25*R25*H25),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R25*H25,IF($B$8=$AS$16,200*R25*H25,IF($B$8=$AS$17,240*R25*H25,IF($B$8=$AS$18,240*R25*H25,IF($B$8=$AS$19,300*R25*H25,IF($B$8=$AS$20,500*R25*H25,IF($B$8=$AS$21,500*R25*H25,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R25*H25,IF($B$8=$BB$35,200*R25*H25,IF($B$8=$BB$36,240*R25*H25,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R25*H25,IF($G$5=$AW$33,240*R25*H25,IF($G$5=$AW$34,240*R25*H25,200*R25*H25))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R25*H25,IF($G$5=$AW$33,240*R25*H25,IF($G$5=$AW$34,240*R25*H25,600/2*R25*H25))),IF($B$8=$BB$39,600/2*R25*H25,IF($B$8=$BB$40,600/2*R25*H25,0))))))))))*G25 | 0 |
| V25 | S25*G25 | 0 |
| W25 | K25*G25 | 0 |
| X25 | T25+U25+V25 | 0 |
| Z25 |  | (blank) |
| AA25 | IF(G25="","",G25) | (blank) |
| AB25 | IF(I25="","",I25) | (blank) |
| AC25 | IF(H25=3,"3P",IF(H25=2,"2P",IF(H25=1,"1P",IF(H25=4,"4P","")))) | (blank) |
| AD25 | IF(AC25="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE25 | IF(AF25="","",IF(OR(AD25=$AW$32,AD25=$AW$33,AD25=$AW$34),N25,O25)) | (blank) |
| AF25 | IFERROR(IF(AG25="","",VLOOKUP(AG25,$M$45:$T$2693,8,FALSE)),AF24) | (blank) |
| AG25 | IF(M25="","",M25) | (blank) |
| AQ25 | AP25/AK25 | 2.4305555555555554e-05 |
| AS25 |  | PANELBOARD |
| AT25 | S19 | 0 |
| AU25 | Q19 | 0 |
| BB25 |  | 1000AF |
| BC25 |  | MAL, NS, THKMA |
| BD25 |  | 72765 |
| BE25 |  | 79065 |
| BF25 |  | 72" X 38" X 25" |
| BH25 |  | 1600A-3200A |
| BI25 | H19*(2400+SUM(W21:W38)/1)*R19 | 0 |
| BJ25 | SUM(W21:W38)/2+700+J19+1000 | 1700 |
| BK25 | 200+K19+200+K19+200 | 600 |
| BL25 | L19+400+700 | 1100 |
| BM25 | 0.28*(E47+E50) | 2197.1961564812686 |
| BN25 | 0.2*E47+0.15*(E48+E49+E50) | 1569.4258260580489 |
| BO25 |  | 1200 |
| BP25 | 500*R21*H21*G21 | 0 |
| BQ25 | IF(H25=4, "1250", "1150")*G25 | 0 |
| B26 |  | SUB TOTAL |
| C26 |  | (blank) |
| D26 |  | (blank) |
| E26 | SUM(E17:E25) | 2430.499529696318 |
| G26 |  | (blank) |
| H26 |  | (blank) |
| I26 |  | (blank) |
| J26 |  | (blank) |
| K26 |  | (blank) |
| L26 |  | (blank) |
| M26 |  | (blank) |
| N26 |  | (blank) |
| O26 |  | (blank) |
| P26 |  | (blank) |
| Q26 |  | (blank) |
| R26 |  | (blank) |
| S26 |  | (blank) |
| T26 | Q26*G26 | 0 |
| U26 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R26*H26,IF($B$8=$BH$21,200*R26*H26,IF($B$8=$BH$22,200*R26*H26,IF($B$8=$BH$23,240*R26*H26,IF($B$8=$BH$24,300*R26*H26,IF($B$8=$BH$25,500*R26*H26,IF($B$8=$BH$26,(BQ26*R26*H26),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R26*H26,IF($B$8=$AS$16,200*R26*H26,IF($B$8=$AS$17,240*R26*H26,IF($B$8=$AS$18,240*R26*H26,IF($B$8=$AS$19,300*R26*H26,IF($B$8=$AS$20,500*R26*H26,IF($B$8=$AS$21,500*R26*H26,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R26*H26,IF($B$8=$BB$35,200*R26*H26,IF($B$8=$BB$36,240*R26*H26,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R26*H26,IF($G$5=$AW$33,240*R26*H26,IF($G$5=$AW$34,240*R26*H26,200*R26*H26))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R26*H26,IF($G$5=$AW$33,240*R26*H26,IF($G$5=$AW$34,240*R26*H26,600/2*R26*H26))),IF($B$8=$BB$39,600/2*R26*H26,IF($B$8=$BB$40,600/2*R26*H26,0))))))))))*G26 | 0 |
| V26 | S26*G26 | 0 |
| W26 | K26*G26 | 0 |
| X26 | T26+U26+V26 | 0 |
| Z26 |  | (blank) |
| AA26 | IF(G26="","",G26) | (blank) |
| AB26 | IF(I26="","",I26) | (blank) |
| AC26 | IF(H26=3,"3P",IF(H26=2,"2P",IF(H26=1,"1P",IF(H26=4,"4P","")))) | (blank) |
| AD26 | IF(AC26="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE26 | IF(AF26="","",IF(OR(AD26=$AW$32,AD26=$AW$33,AD26=$AW$34),N26,O26)) | (blank) |
| AF26 | IFERROR(IF(AG26="","",VLOOKUP(AG26,$M$45:$T$2693,8,FALSE)),AF25) | (blank) |
| AG26 | IF(M26="","",M26) | (blank) |
| AS26 |  | AUTOMATIC TRANSFER SWITCH ( ATS ) |
| AT26 | S19*3 | 0 |
| AU26 | Q19*2 | 0 |
| BB26 |  | 1600AF |
| BC26 |  | SQ.D. NS |
| BD26 |  | 98000 |
| BE26 |  | 104000 |
| BF26 |  | 72" X 38" X 25" |
| BH26 |  | ACB |
| BI26 | H19*(1300)*R19 | 0 |
| BJ26 |  | 2100 |
| BK26 | 250+K19+250 | 500 |
| BL26 | L19+400+700 | 1100 |
| BM26 | 0.28*(E47+E50) | 2197.1961564812686 |
| BN26 | 0.2*E47+0.15*(E48+E49+E50) | 1569.4258260580489 |
| BO26 |  | 23000 |
| BP26 | (BQ21*R21*H21)+(1300*R19*H21)*G21 | 0 |
| BQ26 | IF(H26=4, "1250", "1150")*G26 | 0 |
| B27 |  | (blank) |
| C27 |  | (blank) |
| D27 |  | (blank) |
| E27 |  | (blank) |
| G27 |  | (blank) |
| H27 |  | (blank) |
| I27 |  | (blank) |
| J27 |  | (blank) |
| K27 |  | (blank) |
| L27 |  | (blank) |
| M27 |  | (blank) |
| N27 |  | (blank) |
| O27 |  | (blank) |
| P27 |  | (blank) |
| Q27 |  | (blank) |
| R27 |  | (blank) |
| S27 |  | (blank) |
| T27 | Q27*G27 | 0 |
| U27 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R27*H27,IF($B$8=$BH$21,200*R27*H27,IF($B$8=$BH$22,200*R27*H27,IF($B$8=$BH$23,240*R27*H27,IF($B$8=$BH$24,300*R27*H27,IF($B$8=$BH$25,500*R27*H27,IF($B$8=$BH$26,(BQ27*R27*H27),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R27*H27,IF($B$8=$AS$16,200*R27*H27,IF($B$8=$AS$17,240*R27*H27,IF($B$8=$AS$18,240*R27*H27,IF($B$8=$AS$19,300*R27*H27,IF($B$8=$AS$20,500*R27*H27,IF($B$8=$AS$21,500*R27*H27,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R27*H27,IF($B$8=$BB$35,200*R27*H27,IF($B$8=$BB$36,240*R27*H27,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R27*H27,IF($G$5=$AW$33,240*R27*H27,IF($G$5=$AW$34,240*R27*H27,200*R27*H27))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R27*H27,IF($G$5=$AW$33,240*R27*H27,IF($G$5=$AW$34,240*R27*H27,600/2*R27*H27))),IF($B$8=$BB$39,600/2*R27*H27,IF($B$8=$BB$40,600/2*R27*H27,0))))))))))*G27 | 0 |
| V27 | S27*G27 | 0 |
| W27 | K27*G27 | 0 |
| X27 | T27+U27+V27 | 0 |
| Z27 |  | (blank) |
| AA27 | IF(G27="","",G27) | (blank) |
| AB27 | IF(I27="","",I27) | (blank) |
| AC27 | IF(H27=3,"3P",IF(H27=2,"2P",IF(H27=1,"1P",IF(H27=4,"4P","")))) | (blank) |
| AD27 | IF(AC27="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE27 | IF(AF27="","",IF(OR(AD27=$AW$32,AD27=$AW$33,AD27=$AW$34),N27,O27)) | (blank) |
| AF27 | IFERROR(IF(AG27="","",VLOOKUP(AG27,$M$45:$T$2693,8,FALSE)),AF26) | (blank) |
| AG27 | IF(M27="","",M27) | (blank) |
| AS27 |  | MANUAL TRANSFER SWITCH ( MTS ) |
| AT27 | S19*3 | 0 |
| AU27 | Q19*2 | 0 |
| BB27 |  | 2000AF |
| BC27 |  | SQ.D. NS |
| BD27 |  | 147840 |
| BE27 |  | 154140 |
| BF27 |  | 80" X 40" X 48" |
| BJ27 | SUM(W21:W38)/2+700+J19+1000 | 1700 |
| BQ27 | IF(H27=4, "1250", "1150")*G27 | 0 |
| B28 |  | DESCRIPTION |
| C28 |  | QUANTITY |
| D28 |  | UNIT COST |
| E28 |  | AMOUNT |
| G28 |  | (blank) |
| H28 |  | (blank) |
| I28 |  | (blank) |
| J28 |  | (blank) |
| K28 |  | (blank) |
| L28 |  | (blank) |
| M28 |  | (blank) |
| N28 |  | (blank) |
| O28 |  | (blank) |
| P28 |  | (blank) |
| Q28 |  | (blank) |
| R28 |  | (blank) |
| S28 |  | (blank) |
| T28 | Q28*G28 | 0 |
| U28 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R28*H28,IF($B$8=$BH$21,200*R28*H28,IF($B$8=$BH$22,200*R28*H28,IF($B$8=$BH$23,240*R28*H28,IF($B$8=$BH$24,300*R28*H28,IF($B$8=$BH$25,500*R28*H28,IF($B$8=$BH$26,(BQ28*R28*H28),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R28*H28,IF($B$8=$AS$16,200*R28*H28,IF($B$8=$AS$17,240*R28*H28,IF($B$8=$AS$18,240*R28*H28,IF($B$8=$AS$19,300*R28*H28,IF($B$8=$AS$20,500*R28*H28,IF($B$8=$AS$21,500*R28*H28,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R28*H28,IF($B$8=$BB$35,200*R28*H28,IF($B$8=$BB$36,240*R28*H28,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R28*H28,IF($G$5=$AW$33,240*R28*H28,IF($G$5=$AW$34,240*R28*H28,200*R28*H28))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R28*H28,IF($G$5=$AW$33,240*R28*H28,IF($G$5=$AW$34,240*R28*H28,600/2*R28*H28))),IF($B$8=$BB$39,600/2*R28*H28,IF($B$8=$BB$40,600/2*R28*H28,0))))))))))*G28 | 0 |
| V28 | S28*G28 | 0 |
| W28 | K28*G28 | 0 |
| X28 | T28+U28+V28 | 0 |
| Z28 |  | (blank) |
| AA28 | IF(G28="","",G28) | (blank) |
| AB28 | IF(I28="","",I28) | (blank) |
| AC28 | IF(H28=3,"3P",IF(H28=2,"2P",IF(H28=1,"1P",IF(H28=4,"4P","")))) | (blank) |
| AD28 | IF(AC28="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE28 | IF(AF28="","",IF(OR(AD28=$AW$32,AD28=$AW$33,AD28=$AW$34),N28,O28)) | (blank) |
| AF28 | IFERROR(IF(AG28="","",VLOOKUP(AG28,$M$45:$T$2693,8,FALSE)),AF27) | (blank) |
| AG28 | IF(M28="","",M28) | (blank) |
| AS28 |  | ENCLOSED CIRCUIT BREAKER ( ECB ) |
| AT28 | S19 | 0 |
| AU28 | Q19 | 0 |
| BB28 |  | ACB |
| BQ28 | IF(H28=4, "1250", "1150")*G28 | 0 |
| B29 |  | RUBBER |
| C29 | (C12*2)+(C13*2) | 2780 |
| D29 |  | 0.2 |
| E29 | IF($J$8="",AT84,AT84*J8) | 556 |
| G29 |  | (blank) |
| H29 |  | (blank) |
| I29 |  | (blank) |
| J29 |  | (blank) |
| K29 |  | (blank) |
| L29 |  | (blank) |
| M29 |  | (blank) |
| N29 |  | (blank) |
| O29 |  | (blank) |
| P29 |  | (blank) |
| Q29 |  | (blank) |
| R29 |  | (blank) |
| S29 |  | (blank) |
| T29 | Q29*G29 | 0 |
| U29 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R29*H29,IF($B$8=$BH$21,200*R29*H29,IF($B$8=$BH$22,200*R29*H29,IF($B$8=$BH$23,240*R29*H29,IF($B$8=$BH$24,300*R29*H29,IF($B$8=$BH$25,500*R29*H29,IF($B$8=$BH$26,(BQ29*R29*H29),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R29*H29,IF($B$8=$AS$16,200*R29*H29,IF($B$8=$AS$17,240*R29*H29,IF($B$8=$AS$18,240*R29*H29,IF($B$8=$AS$19,300*R29*H29,IF($B$8=$AS$20,500*R29*H29,IF($B$8=$AS$21,500*R29*H29,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R29*H29,IF($B$8=$BB$35,200*R29*H29,IF($B$8=$BB$36,240*R29*H29,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R29*H29,IF($G$5=$AW$33,240*R29*H29,IF($G$5=$AW$34,240*R29*H29,200*R29*H29))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R29*H29,IF($G$5=$AW$33,240*R29*H29,IF($G$5=$AW$34,240*R29*H29,600/2*R29*H29))),IF($B$8=$BB$39,600/2*R29*H29,IF($B$8=$BB$40,600/2*R29*H29,0))))))))))*G29 | 0 |
| V29 | S29*G29 | 0 |
| W29 | K29*G29 | 0 |
| X29 | T29+U29+V29 | 0 |
| Z29 |  | (blank) |
| AA29 | IF(G29="","",G29) | (blank) |
| AB29 | IF(I29="","",I29) | (blank) |
| AC29 | IF(H29=3,"3P",IF(H29=2,"2P",IF(H29=1,"1P",IF(H29=4,"4P","")))) | (blank) |
| AD29 | IF(AC29="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE29 | IF(AF29="","",IF(OR(AD29=$AW$32,AD29=$AW$33,AD29=$AW$34),N29,O29)) | (blank) |
| AF29 | IFERROR(IF(AG29="","",VLOOKUP(AG29,$M$45:$T$2693,8,FALSE)),AF28) | (blank) |
| AG29 | IF(M29="","",M29) | (blank) |
| BQ29 | IF(H29=4, "1250", "1150")*G29 | 0 |
| B30 |  | PAINT(in2) |
| C30 | C24 | 4745.7423 |
| D30 |  | 0.7 |
| E30 | IF($J$8="",D30*C30,D30*C30*J8) | 3322.01961 |
| G30 |  | (blank) |
| H30 |  | (blank) |
| I30 |  | (blank) |
| J30 |  | (blank) |
| K30 |  | (blank) |
| L30 |  | (blank) |
| M30 |  | (blank) |
| N30 |  | (blank) |
| O30 |  | (blank) |
| P30 |  | (blank) |
| Q30 |  | (blank) |
| R30 |  | (blank) |
| S30 |  | (blank) |
| T30 | Q30*G30 | 0 |
| U30 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R30*H30,IF($B$8=$BH$21,200*R30*H30,IF($B$8=$BH$22,200*R30*H30,IF($B$8=$BH$23,240*R30*H30,IF($B$8=$BH$24,300*R30*H30,IF($B$8=$BH$25,500*R30*H30,IF($B$8=$BH$26,(BQ30*R30*H30),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R30*H30,IF($B$8=$AS$16,200*R30*H30,IF($B$8=$AS$17,240*R30*H30,IF($B$8=$AS$18,240*R30*H30,IF($B$8=$AS$19,300*R30*H30,IF($B$8=$AS$20,500*R30*H30,IF($B$8=$AS$21,500*R30*H30,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R30*H30,IF($B$8=$BB$35,200*R30*H30,IF($B$8=$BB$36,240*R30*H30,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R30*H30,IF($G$5=$AW$33,240*R30*H30,IF($G$5=$AW$34,240*R30*H30,200*R30*H30))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R30*H30,IF($G$5=$AW$33,240*R30*H30,IF($G$5=$AW$34,240*R30*H30,600/2*R30*H30))),IF($B$8=$BB$39,600/2*R30*H30,IF($B$8=$BB$40,600/2*R30*H30,0))))))))))*G30 | 0 |
| V30 | S30*G30 | 0 |
| W30 | K30*G30 | 0 |
| X30 | T30+U30+V30 | 0 |
| Z30 |  | (blank) |
| AA30 | IF(G30="","",G30) | (blank) |
| AB30 | IF(I30="","",I30) | (blank) |
| AC30 | IF(H30=3,"3P",IF(H30=2,"2P",IF(H30=1,"1P",IF(H30=4,"4P","")))) | (blank) |
| AD30 | IF(AC30="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE30 | IF(AF30="","",IF(OR(AD30=$AW$32,AD30=$AW$33,AD30=$AW$34),N30,O30)) | (blank) |
| AF30 | IFERROR(IF(AG30="","",VLOOKUP(AG30,$M$45:$T$2693,8,FALSE)),AF29) | (blank) |
| AG30 | IF(M30="","",M30) | (blank) |
| BB30 |  | ATS COMPUTATIONS |
| BQ30 | IF(H30=4, "1250", "1150")*G30 | 0 |
| B31 |  | METERING |
| C31 |  | (blank) |
| D31 |  | (blank) |
| E31 | IF($D$25=$B$61,E67,) | 0 |
| G31 |  | (blank) |
| H31 |  | (blank) |
| I31 |  | (blank) |
| J31 |  | (blank) |
| K31 |  | (blank) |
| L31 |  | (blank) |
| M31 |  | (blank) |
| N31 |  | (blank) |
| O31 |  | (blank) |
| P31 |  | (blank) |
| Q31 |  | (blank) |
| R31 |  | (blank) |
| S31 |  | (blank) |
| T31 | Q31*G31 | 0 |
| U31 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R31*H31,IF($B$8=$BH$21,200*R31*H31,IF($B$8=$BH$22,200*R31*H31,IF($B$8=$BH$23,240*R31*H31,IF($B$8=$BH$24,300*R31*H31,IF($B$8=$BH$25,500*R31*H31,IF($B$8=$BH$26,(BQ31*R31*H31),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R31*H31,IF($B$8=$AS$16,200*R31*H31,IF($B$8=$AS$17,240*R31*H31,IF($B$8=$AS$18,240*R31*H31,IF($B$8=$AS$19,300*R31*H31,IF($B$8=$AS$20,500*R31*H31,IF($B$8=$AS$21,500*R31*H31,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R31*H31,IF($B$8=$BB$35,200*R31*H31,IF($B$8=$BB$36,240*R31*H31,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R31*H31,IF($G$5=$AW$33,240*R31*H31,IF($G$5=$AW$34,240*R31*H31,200*R31*H31))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R31*H31,IF($G$5=$AW$33,240*R31*H31,IF($G$5=$AW$34,240*R31*H31,600/2*R31*H31))),IF($B$8=$BB$39,600/2*R31*H31,IF($B$8=$BB$40,600/2*R31*H31,0))))))))))*G31 | 0 |
| V31 | S31*G31 | 0 |
| W31 | K31*G31 | 0 |
| X31 | T31+U31+V31 | 0 |
| Z31 |  | (blank) |
| AA31 | IF(G31="","",G31) | (blank) |
| AB31 | IF(I31="","",I31) | (blank) |
| AC31 | IF(H31=3,"3P",IF(H31=2,"2P",IF(H31=1,"1P",IF(H31=4,"4P","")))) | (blank) |
| AD31 | IF(AC31="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE31 | IF(AF31="","",IF(OR(AD31=$AW$32,AD31=$AW$33,AD31=$AW$34),N31,O31)) | (blank) |
| AF31 | IFERROR(IF(AG31="","",VLOOKUP(AG31,$M$45:$T$2693,8,FALSE)),AF30) | (blank) |
| AG31 | IF(M31="","",M31) | (blank) |
| BQ31 | IF(H31=4, "1250", "1150")*G31 | 0 |
| B32 |  | GROUND BUSBAR |
| C32 | IF($B$5=$AS$25,401,IF($B$5=$AS$26,$C$13,401)) | 401 |
| D32 | 0.5*R19 | 0 |
| E32 | D32*C32*J8 | 0 |
| G32 |  | (blank) |
| H32 |  | (blank) |
| I32 |  | (blank) |
| J32 |  | (blank) |
| K32 |  | (blank) |
| L32 |  | (blank) |
| M32 |  | (blank) |
| N32 |  | (blank) |
| O32 |  | (blank) |
| P32 |  | (blank) |
| Q32 |  | (blank) |
| R32 |  | (blank) |
| S32 |  | (blank) |
| T32 | Q32*G32 | 0 |
| U32 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R32*H32,IF($B$8=$BH$21,200*R32*H32,IF($B$8=$BH$22,200*R32*H32,IF($B$8=$BH$23,240*R32*H32,IF($B$8=$BH$24,300*R32*H32,IF($B$8=$BH$25,500*R32*H32,IF($B$8=$BH$26,(BQ32*R32*H32),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R32*H32,IF($B$8=$AS$16,200*R32*H32,IF($B$8=$AS$17,240*R32*H32,IF($B$8=$AS$18,240*R32*H32,IF($B$8=$AS$19,300*R32*H32,IF($B$8=$AS$20,500*R32*H32,IF($B$8=$AS$21,500*R32*H32,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R32*H32,IF($B$8=$BB$35,200*R32*H32,IF($B$8=$BB$36,240*R32*H32,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R32*H32,IF($G$5=$AW$33,240*R32*H32,IF($G$5=$AW$34,240*R32*H32,200*R32*H32))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R32*H32,IF($G$5=$AW$33,240*R32*H32,IF($G$5=$AW$34,240*R32*H32,600/2*R32*H32))),IF($B$8=$BB$39,600/2*R32*H32,IF($B$8=$BB$40,600/2*R32*H32,0))))))))))*G32 | 0 |
| V32 | S32*G32 | 0 |
| W32 | K32*G32 | 0 |
| X32 | T32+U32+V32 | 0 |
| Z32 |  | (blank) |
| AA32 | IF(G32="","",G32) | (blank) |
| AB32 | IF(I32="","",I32) | (blank) |
| AC32 | IF(H32=3,"3P",IF(H32=2,"2P",IF(H32=1,"1P",IF(H32=4,"4P","")))) | (blank) |
| AD32 | IF(AC32="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE32 | IF(AF32="","",IF(OR(AD32=$AW$32,AD32=$AW$33,AD32=$AW$34),N32,O32)) | (blank) |
| AF32 | IFERROR(IF(AG32="","",VLOOKUP(AG32,$M$45:$T$2693,8,FALSE)),AF31) | (blank) |
| AG32 | IF(M32="","",M32) | (blank) |
| AW32 |  | 220V |
| AX32 |  | ENCLOSURE AND BUSBAR |
| BQ32 | IF(H32=4, "1250", "1150")*G32 | 0 |
| B33 |  | NEUTRAL BUSBAR |
| C33 | IF($B$5=$AS$27,IF($B$8=$BH$26,$BJ$27,C12),IF($B$5=$AS$28,C12/6,C12)) | 850 |
| D33 | R19 | 0 |
| E33 | IF(OR($G$5=$AW$35,$G$5=$AW$36,$G$5=$AW$37),D33*C33,0)*J8 | 0 |
| G33 |  | (blank) |
| H33 |  | (blank) |
| I33 |  | (blank) |
| J33 |  | (blank) |
| K33 |  | (blank) |
| L33 |  | (blank) |
| M33 |  | (blank) |
| N33 |  | (blank) |
| O33 |  | (blank) |
| P33 |  | (blank) |
| Q33 |  | (blank) |
| R33 |  | (blank) |
| S33 |  | (blank) |
| T33 | Q33*G33 | 0 |
| U33 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R33*H33,IF($B$8=$BH$21,200*R33*H33,IF($B$8=$BH$22,200*R33*H33,IF($B$8=$BH$23,240*R33*H33,IF($B$8=$BH$24,300*R33*H33,IF($B$8=$BH$25,500*R33*H33,IF($B$8=$BH$26,(BQ33*R33*H33),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R33*H33,IF($B$8=$AS$16,200*R33*H33,IF($B$8=$AS$17,240*R33*H33,IF($B$8=$AS$18,240*R33*H33,IF($B$8=$AS$19,300*R33*H33,IF($B$8=$AS$20,500*R33*H33,IF($B$8=$AS$21,500*R33*H33,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R33*H33,IF($B$8=$BB$35,200*R33*H33,IF($B$8=$BB$36,240*R33*H33,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R33*H33,IF($G$5=$AW$33,240*R33*H33,IF($G$5=$AW$34,240*R33*H33,200*R33*H33))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R33*H33,IF($G$5=$AW$33,240*R33*H33,IF($G$5=$AW$34,240*R33*H33,600/2*R33*H33))),IF($B$8=$BB$39,600/2*R33*H33,IF($B$8=$BB$40,600/2*R33*H33,0))))))))))*G33 | 0 |
| V33 | S33*G33 | 0 |
| W33 | K33*G33 | 0 |
| X33 | T33+U33+V33 | 0 |
| Z33 |  | (blank) |
| AA33 | IF(G33="","",G33) | (blank) |
| AB33 | IF(I33="","",I33) | (blank) |
| AC33 | IF(H33=3,"3P",IF(H33=2,"2P",IF(H33=1,"1P",IF(H33=4,"4P","")))) | (blank) |
| AD33 | IF(AC33="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE33 | IF(AF33="","",IF(OR(AD33=$AW$32,AD33=$AW$33,AD33=$AW$34),N33,O33)) | (blank) |
| AF33 | IFERROR(IF(AG33="","",VLOOKUP(AG33,$M$45:$T$2693,8,FALSE)),AF32) | (blank) |
| AG33 | IF(M33="","",M33) | (blank) |
| AW33 |  | 230V |
| AX33 |  | ENCLOSURE, BUSBAR AND LUGS |
| BB33 |  | RATING |
| BC33 |  | CAT. # |
| BD33 |  | PRICE 220V |
| BE33 |  | PRICE 480V |
| BF33 |  | ENCLOSURE SIZE |
| BG33 |  | MAIN BUSBAR |
| BH33 |  | H |
| BI33 |  | W |
| BJ33 |  | D |
| BK33 |  | COST OF LABOR |
| BL33 |  | MARK UP230V |
| BM33 |  | MARK UP400V |
| BN33 |  | BUSBAR 230V |
| BO33 |  | BUSBAR 400V |
| BQ33 | IF(H33=4, "1250", "1150")*G33 | 0 |
| B34 |  | Common Busbar |
| C34 | IF(J8=1,0,((1000*J8)-1000)) | 0 |
| D34 | R19*H19 | 0 |
| E34 | D34*C34 | 0 |
| G34 |  | (blank) |
| H34 |  | (blank) |
| I34 |  | (blank) |
| J34 |  | (blank) |
| K34 |  | (blank) |
| L34 |  | (blank) |
| M34 |  | (blank) |
| N34 |  | (blank) |
| O34 |  | (blank) |
| P34 |  | (blank) |
| Q34 |  | (blank) |
| R34 |  | (blank) |
| S34 |  | (blank) |
| T34 | Q34*G34 | 0 |
| U34 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R34*H34,IF($B$8=$BH$21,200*R34*H34,IF($B$8=$BH$22,200*R34*H34,IF($B$8=$BH$23,240*R34*H34,IF($B$8=$BH$24,300*R34*H34,IF($B$8=$BH$25,500*R34*H34,IF($B$8=$BH$26,(BQ34*R34*H34),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R34*H34,IF($B$8=$AS$16,200*R34*H34,IF($B$8=$AS$17,240*R34*H34,IF($B$8=$AS$18,240*R34*H34,IF($B$8=$AS$19,300*R34*H34,IF($B$8=$AS$20,500*R34*H34,IF($B$8=$AS$21,500*R34*H34,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R34*H34,IF($B$8=$BB$35,200*R34*H34,IF($B$8=$BB$36,240*R34*H34,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R34*H34,IF($G$5=$AW$33,240*R34*H34,IF($G$5=$AW$34,240*R34*H34,200*R34*H34))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R34*H34,IF($G$5=$AW$33,240*R34*H34,IF($G$5=$AW$34,240*R34*H34,600/2*R34*H34))),IF($B$8=$BB$39,600/2*R34*H34,IF($B$8=$BB$40,600/2*R34*H34,0))))))))))*G34 | 0 |
| V34 | S34*G34 | 0 |
| W34 | K34*G34 | 0 |
| X34 | T34+U34+V34 | 0 |
| Z34 |  | (blank) |
| AA34 | IF(G34="","",G34) | (blank) |
| AB34 | IF(I34="","",I34) | (blank) |
| AC34 | IF(H34=3,"3P",IF(H34=2,"2P",IF(H34=1,"1P",IF(H34=4,"4P","")))) | (blank) |
| AD34 | IF(AC34="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE34 | IF(AF34="","",IF(OR(AD34=$AW$32,AD34=$AW$33,AD34=$AW$34),N34,O34)) | (blank) |
| AF34 | IFERROR(IF(AG34="","",VLOOKUP(AG34,$M$45:$T$2693,8,FALSE)),AF33) | (blank) |
| AG34 | IF(M34="","",M34) | (blank) |
| AW34 |  | 240V |
| AX34 |  | BREAKER, BUSBAR & LUGS |
| BB34 |  | 20A-100A |
| BC34 |  | EZD |
| BD34 |  | 30000 |
| BE34 |  | 30000 |
| BF34 |  | 23" X 20" X 12" |
| BG34 | H19*(400+SUM(W21:W38)/2)*R19 | 0 |
| BH34 | SUM(W21:W38)/2+290 | 290 |
| BI34 |  | 510 |
| BJ34 |  | 310 |
| BK34 | 0.4*(E47+E46) | 3138.8516521160977 |
| BL34 | 0.2*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BM34 | 0.2*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BN34 | 150*R21*H21*G21 | 0 |
| BO34 | 150*R21*H21*G21 | 0 |
| BQ34 | IF(H34=4, "1250", "1150")*G34 | 0 |
| B35 |  | Extended Busbar |
| C35 |  | 1500 |
| D35 | R19 | 0 |
| E35 | IF(OR($B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),D35*C35,0)*J8 | 0 |
| G35 |  | (blank) |
| H35 |  | (blank) |
| I35 |  | (blank) |
| J35 |  | (blank) |
| K35 |  | (blank) |
| L35 |  | (blank) |
| M35 |  | (blank) |
| N35 |  | (blank) |
| O35 |  | (blank) |
| P35 |  | (blank) |
| Q35 |  | (blank) |
| R35 |  | (blank) |
| S35 |  | (blank) |
| T35 | Q35*G35 | 0 |
| U35 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R35*H35,IF($B$8=$BH$21,200*R35*H35,IF($B$8=$BH$22,200*R35*H35,IF($B$8=$BH$23,240*R35*H35,IF($B$8=$BH$24,300*R35*H35,IF($B$8=$BH$25,500*R35*H35,IF($B$8=$BH$26,(BQ35*R35*H35),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R35*H35,IF($B$8=$AS$16,200*R35*H35,IF($B$8=$AS$17,240*R35*H35,IF($B$8=$AS$18,240*R35*H35,IF($B$8=$AS$19,300*R35*H35,IF($B$8=$AS$20,500*R35*H35,IF($B$8=$AS$21,500*R35*H35,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R35*H35,IF($B$8=$BB$35,200*R35*H35,IF($B$8=$BB$36,240*R35*H35,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R35*H35,IF($G$5=$AW$33,240*R35*H35,IF($G$5=$AW$34,240*R35*H35,200*R35*H35))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R35*H35,IF($G$5=$AW$33,240*R35*H35,IF($G$5=$AW$34,240*R35*H35,600/2*R35*H35))),IF($B$8=$BB$39,600/2*R35*H35,IF($B$8=$BB$40,600/2*R35*H35,0))))))))))*G35 | 0 |
| V35 | S35*G35 | 0 |
| W35 | K35*G35 | 0 |
| X35 | T35+U35+V35 | 0 |
| Z35 |  | (blank) |
| AA35 | IF(G35="","",G35) | (blank) |
| AB35 | IF(I35="","",I35) | (blank) |
| AC35 | IF(H35=3,"3P",IF(H35=2,"2P",IF(H35=1,"1P",IF(H35=4,"4P","")))) | (blank) |
| AD35 | IF(AC35="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE35 | IF(AF35="","",IF(OR(AD35=$AW$32,AD35=$AW$33,AD35=$AW$34),N35,O35)) | (blank) |
| AF35 | IFERROR(IF(AG35="","",VLOOKUP(AG35,$M$45:$T$2693,8,FALSE)),AF34) | (blank) |
| AG35 | IF(M35="","",M35) | (blank) |
| AW35 |  | 380V |
| BB35 |  | 125A-250A |
| BC35 |  | EZD, FEV |
| BD35 |  | 30000 |
| BE35 |  | 30000 |
| BF35 |  | 23" X 20" X 12" |
| BG35 | H19*(500+SUM(W21:W38)/2)*R19 | 0 |
| BH35 | SUM(W21:W38)/2+820 | 820 |
| BI35 |  | 590 |
| BJ35 |  | 360 |
| BK35 | 0.4*(E47+E46) | 3138.8516521160977 |
| BL35 | 0.15*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BM35 | 0.2*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BN35 | 200*R21*H21*G21 | 0 |
| BO35 | 200*R21*H21*G21 | 0 |
| BQ35 | IF(H35=4, "1250", "1150")*G35 | 0 |
| B36 |  | Mechanical Interlock |
| C36 |  | 1 |
| D36 | IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BO$26,8,FALSE),0) | 0 |
| E36 | IF($B$5=$AS$27,D36*C36,0) | 0 |
| G36 |  | (blank) |
| H36 |  | (blank) |
| I36 |  | (blank) |
| J36 |  | (blank) |
| K36 |  | (blank) |
| L36 |  | (blank) |
| M36 |  | (blank) |
| N36 |  | (blank) |
| O36 |  | (blank) |
| P36 |  | (blank) |
| Q36 |  | (blank) |
| R36 |  | (blank) |
| S36 |  | (blank) |
| T36 | Q36*G36 | 0 |
| U36 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R36*H36,IF($B$8=$BH$21,200*R36*H36,IF($B$8=$BH$22,200*R36*H36,IF($B$8=$BH$23,240*R36*H36,IF($B$8=$BH$24,300*R36*H36,IF($B$8=$BH$25,500*R36*H36,IF($B$8=$BH$26,(BQ36*R36*H36),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R36*H36,IF($B$8=$AS$16,200*R36*H36,IF($B$8=$AS$17,240*R36*H36,IF($B$8=$AS$18,240*R36*H36,IF($B$8=$AS$19,300*R36*H36,IF($B$8=$AS$20,500*R36*H36,IF($B$8=$AS$21,500*R36*H36,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R36*H36,IF($B$8=$BB$35,200*R36*H36,IF($B$8=$BB$36,240*R36*H36,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R36*H36,IF($G$5=$AW$33,240*R36*H36,IF($G$5=$AW$34,240*R36*H36,200*R36*H36))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R36*H36,IF($G$5=$AW$33,240*R36*H36,IF($G$5=$AW$34,240*R36*H36,600/2*R36*H36))),IF($B$8=$BB$39,600/2*R36*H36,IF($B$8=$BB$40,600/2*R36*H36,0))))))))))*G36 | 0 |
| V36 | S36*G36 | 0 |
| W36 | K36*G36 | 0 |
| X36 | T36+U36+V36 | 0 |
| Z36 |  | (blank) |
| AA36 | IF(G36="","",G36) | (blank) |
| AB36 | IF(I36="","",I36) | (blank) |
| AC36 | IF(H36=3,"3P",IF(H36=2,"2P",IF(H36=1,"1P",IF(H36=4,"4P","")))) | (blank) |
| AD36 | IF(AC36="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE36 | IF(AF36="","",IF(OR(AD36=$AW$32,AD36=$AW$33,AD36=$AW$34),N36,O36)) | (blank) |
| AF36 | IFERROR(IF(AG36="","",VLOOKUP(AG36,$M$45:$T$2693,8,FALSE)),AF35) | (blank) |
| AG36 | IF(M36="","",M36) | (blank) |
| AW36 |  | 400V |
| BB36 |  | 300A-400A |
| BC36 |  | NBD, THJK |
| BD36 |  | 40000 |
| BE36 |  | 40000 |
| BF36 |  | 38" X 28" X 15" |
| BG36 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BH36 | SUM(W21:W38)/2+970 | 970 |
| BI36 |  | 710 |
| BJ36 |  | 380 |
| BK36 | 0.4*(E47+E46) | 3138.8516521160977 |
| BL36 | 0.2*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BM36 | 0.2*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BN36 | 240*R21*H21*G21 | 0 |
| BO36 | 240*R21*H21*G21 | 0 |
| BQ36 | IF(H36=4, "1250", "1150")*G36 | 0 |
| B37 |  | Pilot Light |
| C37 |  | 2 |
| D37 |  | 200 |
| E37 | IF($B$5=$AS$27,D37*C37,0) | 0 |
| G37 |  | (blank) |
| H37 |  | (blank) |
| I37 |  | (blank) |
| J37 |  | (blank) |
| K37 |  | (blank) |
| L37 |  | (blank) |
| M37 |  | (blank) |
| N37 |  | (blank) |
| O37 |  | (blank) |
| P37 |  | (blank) |
| Q37 |  | (blank) |
| R37 |  | (blank) |
| S37 |  | (blank) |
| T37 | Q37*G37 | 0 |
| U37 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R37*H37,IF($B$8=$BH$21,200*R37*H37,IF($B$8=$BH$22,200*R37*H37,IF($B$8=$BH$23,240*R37*H37,IF($B$8=$BH$24,300*R37*H37,IF($B$8=$BH$25,500*R37*H37,IF($B$8=$BH$26,(BQ37*R37*H37),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R37*H37,IF($B$8=$AS$16,200*R37*H37,IF($B$8=$AS$17,240*R37*H37,IF($B$8=$AS$18,240*R37*H37,IF($B$8=$AS$19,300*R37*H37,IF($B$8=$AS$20,500*R37*H37,IF($B$8=$AS$21,500*R37*H37,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R37*H37,IF($B$8=$BB$35,200*R37*H37,IF($B$8=$BB$36,240*R37*H37,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R37*H37,IF($G$5=$AW$33,240*R37*H37,IF($G$5=$AW$34,240*R37*H37,200*R37*H37))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R37*H37,IF($G$5=$AW$33,240*R37*H37,IF($G$5=$AW$34,240*R37*H37,600/2*R37*H37))),IF($B$8=$BB$39,600/2*R37*H37,IF($B$8=$BB$40,600/2*R37*H37,0))))))))))*G37 | 0 |
| V37 | S37*G37 | 0 |
| W37 | K37*G37 | 0 |
| X37 | T37+U37+V37 | 0 |
| Z37 |  | (blank) |
| AA37 | IF(G37="","",G37) | (blank) |
| AB37 | IF(I37="","",I37) | (blank) |
| AC37 | IF(H37=3,"3P",IF(H37=2,"2P",IF(H37=1,"1P",IF(H37=4,"4P","")))) | (blank) |
| AD37 | IF(AC37="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE37 | IF(AF37="","",IF(OR(AD37=$AW$32,AD37=$AW$33,AD37=$AW$34),N37,O37)) | (blank) |
| AF37 | IFERROR(IF(AG37="","",VLOOKUP(AG37,$M$45:$T$2693,8,FALSE)),AF36) | (blank) |
| AG37 | IF(M37="","",M37) | (blank) |
| AW37 |  | 415V |
| BB37 |  | 500A-600A |
| BC37 |  | NBD, THJK |
| BD37 |  | 45000 |
| BE37 |  | 45000 |
| BF37 |  | 38" X 28" X 15" |
| BG37 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BH37 | SUM(W21:W38)/2+970 | 970 |
| BI37 |  | 710 |
| BJ37 |  | 380 |
| BK37 | 0.4*(E47+E46) | 3138.8516521160977 |
| BL37 | 0.2*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BM37 | 0.15*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BN37 | 240*R21*H21*G21 | 0 |
| BO37 | 200*R21*H21*G21 | 0 |
| BQ37 | IF(H37=4, "1250", "1150")*G37 | 0 |
| B38 |  | Cutting(pts) |
| C38 | IF(OR($B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26),50,IF($B$5=$AS$26,50,10)) | 10 |
| D38 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),5,20) | 20 |
| E38 | IF($J$8="",D38*C38,D38*C38*$J$8) | 200 |
| G38 |  | (blank) |
| H38 |  | (blank) |
| I38 |  | (blank) |
| J38 |  | (blank) |
| K38 |  | (blank) |
| L38 |  | (blank) |
| M38 |  | (blank) |
| N38 |  | (blank) |
| O38 |  | (blank) |
| P38 |  | (blank) |
| Q38 |  | (blank) |
| R38 |  | (blank) |
| S38 |  | (blank) |
| T38 | Q38*G38 | 0 |
| U38 | IF($B$5=$AS$27,IF($B$8=$BH$20,150*R38*H38,IF($B$8=$BH$21,200*R38*H38,IF($B$8=$BH$22,200*R38*H38,IF($B$8=$BH$23,240*R38*H38,IF($B$8=$BH$24,300*R38*H38,IF($B$8=$BH$25,500*R38*H38,IF($B$8=$BH$26,(BQ38*R38*H38),0))))))),IF($B$5=$AS$25,IF($B$8=$AS$15,150*R38*H38,IF($B$8=$AS$16,200*R38*H38,IF($B$8=$AS$17,240*R38*H38,IF($B$8=$AS$18,240*R38*H38,IF($B$8=$AS$19,300*R38*H38,IF($B$8=$AS$20,500*R38*H38,IF($B$8=$AS$21,500*R38*H38,0<br>))))))),IF($B$5=$AS$26,IF($B$8=$BB$34,150*R38*H38,IF($B$8=$BB$35,200*R38*H38,IF($B$8=$BB$36,240*R38*H38,IF($B$8=$BB$37,IF($G$5=$AW$32,240*R38*H38,IF($G$5=$AW$33,240*R38*H38,IF($G$5=$AW$34,240*R38*H38,200*R38*H38))),IF($B$8=$BB$38,IF($G$5=$AW$32,240*R38*H38,IF($G$5=$AW$33,240*R38*H38,IF($G$5=$AW$34,240*R38*H38,600/2*R38*H38))),IF($B$8=$BB$39,600/2*R38*H38,IF($B$8=$BB$40,600/2*R38*H38,0))))))))))*G38 | 0 |
| V38 | S38*G38 | 0 |
| W38 | K38*G38 | 0 |
| X38 | T38+U38+V38 | 0 |
| Z38 |  | (blank) |
| AA38 | IF(G38="","",G38) | (blank) |
| AB38 | IF(I38="","",I38) | (blank) |
| AC38 | IF(H38=3,"3P",IF(H38=2,"2P",IF(H38=1,"1P",IF(H38=4,"4P","")))) | (blank) |
| AD38 | IF(AC38="1P","230V",IF(OR($AD$20=$AW$36,$AD$20=$AW$37),"400V",$G$5)) | 400V |
| AE38 | IF(AF38="","",IF(OR(AD38=$AW$32,AD38=$AW$33,AD38=$AW$34),N38,O38)) | (blank) |
| AF38 | IFERROR(IF(AG38="","",VLOOKUP(AG38,$M$45:$T$2693,8,FALSE)),AF37) | (blank) |
| AG38 | IF(M38="","",M38) | (blank) |
| AQ38 |  | Price/3M |
| AR38 |  | BUS PLY |
| AS38 |  | CB Size(Amps) |
| AT38 |  | Supplier |
| AW38 |  | 440V |
| BB38 |  | 800A |
| BC38 |  | MAL, NS, THKMA |
| BD38 |  | 46000 |
| BE38 |  | 46000 |
| BF38 |  | 62" X 38" X 18" |
| BG38 | H19*(700+SUM(W21:W38)/2)*R19 | 0 |
| BH38 | SUM(W21:W38)/2+1580 | 1580 |
| BI38 |  | 970 |
| BJ38 |  | 800 |
| BK38 | 0.28*(E47+E46) | 2197.1961564812686 |
| BL38 | 0.15*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BM38 | 0.2*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BN38 | 240*R21*H21*G21 | 0 |
| BO38 | 600/2*R21*H21*G21 | 0 |
| BQ38 | IF(H38=4, "1250", "1150")*G38 | 0 |
| B39 |  | Bending(pts) |
| C39 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),10,IF($B$8=BB41,(40*4)*J8,IF(OR($B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26),50,IF($B$5=$AS$26,50,21)))) | 21 |
| D39 | IF(OR($B$8=$BE$51,$B$8=$BE$50,$B$8=$BE$52),5,20) | 20 |
| E39 | IF($J$8="",D39*C39,D39*C39*$J$8) | 420 |
| AQ39 | 266*1.1 | 292.6 |
| AR39 |  | 1 |
| AS39 |  | 15, 20, 30 |
| AT39 |  | local |
| AW39 |  | 460V |
| BB39 |  | 1000A-1600A |
| BC39 |  | MAL, NS, THKMA |
| BD39 |  | 48000 |
| BE39 |  | 48000 |
| BF39 |  | 72" X 38" X 25" |
| BG39 | H19*(1000+SUM(W21:W38)/2)*R19 | 0 |
| BH39 | SUM(W21:W38)/2+1830 | 1830 |
| BI39 |  | 970 |
| BJ39 |  | 1000 |
| BK39 | 0.28*(E47+E46) | 2197.1961564812686 |
| BL39 | 0.15*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BM39 | 0.2*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BN39 | 600/2*R21*H21*G21 | 0 |
| BO39 | 600/2*R21*H21*G21 | 0 |
| B40 |  | Others |
| C40 |  | 1 |
| D40 | 0.15*(E32)+0.02*(E26) | 48.60999059392636 |
| E40 | IF($J$8="",D40*C40,D40*C40*$J$8) | 48.60999059392636 |
| AQ40 | 1.1*293 | 322.3 |
| AR40 |  | 1 |
| AS40 |  | 15, 20, 31 |
| AT40 |  | local |
| AW40 |  | 480V |
| BB40 |  | 2000A-3200A |
| BC40 |  | SQ.D. NS |
| BD40 | 4725+110000 | 114725 |
| BE40 | 4725+116000 | 120725 |
| BF40 |  | 80" X 40" X 48" |
| BG40 | H19*(1200+SUM(W21:W38)/2)*R19 | 0 |
| BH40 | SUM(W21:W38)/2+2100 | 2100 |
| BI40 |  | 1000 |
| BJ40 |  | 1200 |
| BK40 | 0.28*(E47+E46) | 2197.1961564812686 |
| BL40 | 0.15*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BM40 | 0.2*E46+0.15*(E48+E49+E47) | 1177.0693695435366 |
| BN40 | IF($G$21="1",((500*R21*H21)+(1200*R19*H21)*1),(500*R21*H21)+(1200*R19*H21)*1)+(600/2*R21*H21*(G21-1)) | 0 |
| BO40 | IF($G$21="1",((500*R21*H21)+(1200*R19*H21)*1),(500*R21*H21)+(1200*R19*H21)*1)+(600/2*R21*H21*(G21-1)) | 0 |
| B41 |  | Door Handle |
| C41 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),2,2)*J8 | 2 |
| D41 | IF(OR($B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58,),400,200) | 200 |
| E41 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,D41*C41) | 400 |
| AQ41 | 1.1*320 | 352 |
| AR41 |  | 1 |
| AS41 |  | 15, 20, 32 |
| AT41 |  | local |
| AW41 |  | 600V |
| B42 |  | Nameplate |
| C42 |  | 1 |
| D42 |  | 150 |
| E42 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,IF($J$8="",D42*C42,D42*C42*$J$8)) | 150 |
| AQ42 | 1.1*347 | 381.70000000000005 |
| AR42 |  | 1 |
| AS42 |  | 15,20,30,40 |
| AT42 |  | local |
| B43 |  | hinges |
| C43 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),8,4)*J8 | 4 |
| D43 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),200,80) | 80 |
| E43 | IF(OR($B$8=$BE$50,$B$8=$BE$52),0,IF($J$8="",D43*C43,D43*C43*$J$8)) | 320 |
| AQ43 | 1.1*373 | 410.3 |
| AR43 |  | 1 |
| AS43 |  | 15,20,30,40 |
| AT43 |  | local |
| B44 |  | contingencies (mtls) |
| C44 |  | 1 |
| D44 | 0.2*E26 | 486.09990593926364 |
| E44 | IF(OR($B$8=$AS$19,$B$8=$AS$20,$B$8=$AS$21,$B$8=$BB$38,$B$8=$BB$39,$B$8=$BB$40,$B$8=$BB$41,$B$8=$BH$24,$B$8=$BH$25,$B$8=$BH$26,$B$8=$BE$55,$B$8=$BE$56,$B$8=$BE$57,$B$8=$BE$58),D44*C44,0)*J8 | 0 |
| AQ44 | AN44*3000 | 423.54476999999997 |
| AR44 |  | 1 |
| AS44 |  | 15,20,30,40 |
| AT44 |  | korea |
| B45 |  | SUB TOTAL |
| C45 |  | (blank) |
| D45 |  | (blank) |
| E45 | SUM(E29:E44) | 5416.629600593926 |
| AQ45 | AN45*3000 | 508.25372400000003 |
| AR45 |  | 1 |
| AS45 |  | 50 |
| AT45 |  | korea |
| B46 |  | METALCLAD FRAME |
| C46 |  | (blank) |
| D46 |  | (blank) |
| E46 | IF($B$5=$AS$26,IF($G$5=$AW$32,VLOOKUP($B$8,$BB$34:$BF$41,3,FALSE),IF($G$5=$AW$33,VLOOKUP($B$8,$BB$34:$BF$41,3,FALSE),IF($G$5=$AW$34,VLOOKUP($B$8,$BB$34:$BF$41,3,FALSE),VLOOKUP($B$8,$BB$34:$BF$41,4,FALSE)))),0) | 0 |
| AQ46 | AN46*3000 | 705.90795 |
| AR46 |  | 1 |
| AS46 |  | 60, 70, 75 |
| AT46 |  | korea |
| BB46 |  | CURRET TRANSFORMER |
| BC46 |  | PRICE |
| BE46 |  | ECB COMPUTATIONS |
| B47 |  | ENCLOSURE |
| C47 |  | (blank) |
| D47 |  | (blank) |
| E47 | IF($G$2=$AX$34,0,E45+E26) | 7847.129130290244 |
| AQ47 | AN47*3000 | 847.0895399999999 |
| AR47 |  | 1 |
| AS47 |  | 100 |
| AT47 |  | korea |
| BB47 |  | CT 10/5A |
| BC47 |  | 560 |
| B48 |  | CIRCUIT BREAKER |
| C48 |  | (blank) |
| D48 |  | (blank) |
| E48 | IF(OR($G$2=$AX$32,$G$2=$AX$33),$T$39*0.01,T39) | 0 |
| AQ48 | AN48*3000 | 1270.6343100000001 |
| AR48 |  | 1 |
| AS48 |  | 100, 125 |
| AT48 |  | korea |
| BB48 |  | CT 15/5A |
| BC48 |  | 560 |
| B49 |  | LUGS |
| C49 |  | (blank) |
| D49 |  | (blank) |
| E49 | IF($G$2=$AX$32,0,IF($B$5=$AS$28,V39*2,V39)) | 0 |
| AQ49 | AN49*3000 | 1411.8159 |
| AR49 |  | 1 |
| AS49 |  | 150 |
| AT49 |  | korea |
| BB49 |  | CT 20/5A |
| BC49 |  | 560 |
| BE49 |  | RATING |
| BF49 |  | MAIN BUSBAR |
| BG49 |  | H |
| BH49 |  | W |
| BI49 |  | D |
| BJ49 |  | COST OF LABOR |
| BK49 |  | MARK UP |
| B50 |  | BUSBAR |
| C50 |  | (blank) |
| D50 |  | (blank) |
| E50 | IF($B$5=$AS$28,0,U39) | 0 |
| AQ50 | AN50*3000 | 1694.1790799999999 |
| AR50 |  | 1 |
| AS50 |  | 175 |
| AT50 |  | korea |
| BB50 |  | CT 25/5A |
| BC50 |  | 560 |
| BE50 |  | 20A-100A SWING TYPE |
| BF50 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG50 | 100+J19+120 | 220 |
| BH50 | 90*2+K19 | 180 |
| BI50 | L19+50+40 | 90 |
| BJ50 | 0.4*(E50+E47) | 3138.8516521160977 |
| BK50 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| B51 |  | ACCESSORIES |
| C51 |  | (blank) |
| D51 |  | (blank) |
| E51 | (E105+E72)*1.15 | 0 |
| AQ51 | AN51*3000 | 2117.7238500000003 |
| AR51 |  | 1 |
| AS51 |  | 200, 225 |
| AT51 |  | korea |
| BB51 |  | CT 30/5A |
| BC51 |  | 560 |
| BE51 |  | 20A-100A HINGED TYPE |
| BF51 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG51 | 100+J19+120 | 220 |
| BH51 | 90*2+K19 | 180 |
| BI51 | L19+50+40 | 90 |
| BJ51 | 0.4*(E50+E47) | 3138.8516521160977 |
| BK51 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| B52 |  | COST COMPUTATION: |
| C52 |  | (blank) |
| D52 |  | (blank) |
| E52 |  | (blank) |
| AQ52 | AN52*3000 | 2823.6318 |
| AR52 |  | 1 |
| AS52 |  | 300 |
| AT52 |  | korea |
| BB52 |  | CT 50/5A |
| BC52 |  | 560 |
| BE52 |  | 125A-250A SWING TYPE |
| BF52 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG52 | 150+J19+150 | 300 |
| BH52 | 120*2+K19 | 240 |
| BI52 | L19+40+55 | 95 |
| BJ52 | 0.4*(E50+E47) | 3138.8516521160977 |
| BK52 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| B53 |  | GRAND TOTAL |
| C53 |  | (blank) |
| D53 |  | (blank) |
| E53 | E47+E48+E49+E50+E46+E51 | 7847.129130290244 |
| AQ53 | AN53*3000 | 3388.3581599999998 |
| AR53 |  | 1 |
| AS53 |  | 350 |
| AT53 |  | korea |
| BB53 |  | CT 75/5A |
| BC53 |  | 560 |
| BE53 |  | 300A-400A |
| BF53 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG53 | 300*2+J19 | 600 |
| BH53 | 220*2+K19 | 440 |
| BI53 | L19+30+55+20 | 105 |
| BJ53 | 0.4*(E50+E47) | 3138.8516521160977 |
| BK53 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| B54 |  | Cost of labor |
| C54 |  | (blank) |
| D54 |  | (blank) |
| E54 | IF($B$5=$AS$26,VLOOKUP($B$8,$BB$34:$BM$41,10,FALSE),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BN$26,6,FALSE),IF($B$5=$AS$25,VLOOKUP($B$8,$AS$15:$AY$21,7,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,6,FALSE))))) | 3138.8516521160977 |
| AQ54 | AN54*3000 | 3529.53975 |
| AR54 |  | 1 |
| AS54 |  | 350 |
| AT54 |  | korea |
| BB54 |  | CT 100/5A |
| BC54 |  | 560 |
| BE54 |  | 500A-630A |
| BF54 | H19*(150+SUM(W21:W38)/2)*R19 | 0 |
| BG54 | 350*2+J19 | 700 |
| BH54 | 250*2+K19 | 500 |
| BI54 | L19+50+55+20 | 125 |
| BJ54 | 0.4*(E50+E47) | 3138.8516521160977 |
| BK54 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| B55 |  | MARK UP |
| C55 |  | (blank) |
| D55 |  | (blank) |
| E55 | IF($B$5=$AS$26,IF(OR($G$5=$AW$32,$G$5=$AW$33,$G$5=$AW$34),VLOOKUP($B$8,$BB$34:$BM$41,11,FALSE),VLOOKUP($B$8,$BB$34:$BM$41,12,FALSE)),IF($B$5=$AS$27,VLOOKUP($B$8,$BH$20:$BN$26,7,FALSE),IF($B$5=$AS$25,VLOOKUP($B$8,$AS$15:$AZ$21,8,FALSE),IF($B$5=$AS$28,VLOOKUP($B$8,$BE$50:$BK$58,7,FALSE))))) | 1177.0693695435366 |
| AQ55 | AN55*3000 | 4235.447700000001 |
| AR55 |  | 1 |
| AS55 |  | 400 |
| AT55 |  | korea |
| BB55 |  | CT 150/5A |
| BC55 |  | 560 |
| BE55 |  | 800A-1600A |
| BF55 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG55 | 500*2+J19 | 1000 |
| BH55 | 300+J21*2+K19+300 | 600 |
| BI55 | L19+60+150 | 210 |
| BJ55 | 0.28*(E50+E47) | 2197.1961564812686 |
| BK55 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| B56 |  | TOTAL |
| C56 |  | (blank) |
| D56 |  | (blank) |
| E56 | SUM(E53:E55) | 12163.050151949878 |
| AQ56 | AN56*3000 | 5647.2636 |
| AR56 |  | 1 |
| AS56 |  | 500, 600 |
| AT56 |  | korea |
| BB56 |  | CT 200/5A |
| BC56 |  | 560 |
| BE56 |  | 800A-1600A FREE STANDING |
| BF56 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG56 | 800*2+J19 | 1600 |
| BH56 | 300+J21*2+K19+300 | 600 |
| BI56 | L19+100+600 | 700 |
| BJ56 | 0.28*(E50+E47) | 2197.1961564812686 |
| BK56 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| B57 |  | Commission 5% + 1% |
| C57 |  | (blank) |
| D57 |  | (blank) |
| E57 | E58-E56 | 776.3649033159509 |
| AQ57 | AN57*3000 | 7059.0795 |
| AR57 |  | 1 |
| AS57 |  | 700 |
| AT57 |  | korea |
| BB57 |  | CT 250/5A |
| BC57 |  | 560 |
| BE57 |  | 2000A-3200A FREE STANDING |
| BF57 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG57 | 900*2+J19 | 1800 |
| BH57 | 300*2+K19 | 600 |
| BI57 | L19+300+700 | 1000 |
| BJ57 | 0.28*(E50+E47) | 2197.1961564812686 |
| BK57 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| B58 |  | SUB-TOTAL |
| C58 |  | (blank) |
| D58 |  | (blank) |
| E58 | E56/0.94 | 12939.415055265828 |
| AQ58 | AN58*3000 | 10165.074480000001 |
| AR58 |  | 1 |
| AS58 |  | 800, 1000 |
| AT58 |  | korea |
| BB58 |  | CT 300/5A |
| BC58 |  | 630 |
| BE58 |  | 4000A-6300A FREE STANDING |
| BF58 | H19*(200+SUM(W21:W38)/2)*R19 | 0 |
| BG58 | 900*2+J19 | 1800 |
| BH58 | 300*2+K19+300 | 900 |
| BI58 | L19+250+700 | 950 |
| BJ58 | 0.28*(E50+E47) | 2197.1961564812686 |
| BK58 | 0.15*E47+0.15*(E48+E49+E50) | 1177.0693695435366 |
| B59 |  | SELLING |
| C59 |  | (blank) |
| D59 |  | 0.7 |
| E59 | E58/D59 | 18484.878650379756 |
| AQ59 | AN59*3000 | 10588.619249999998 |
| AR59 |  | 1 |
| AS59 |  | 1000 |
| AT59 |  | korea |
| BB59 |  | CT 400/5A |
| BC59 |  | 750 |
| AQ60 | AN60*3000 | 11294.5272 |
| AR60 |  | 1 |
| AS60 |  | 1200 |
| AT60 |  | korea |
| BB60 |  | CT 500/5A |
| BC60 |  | 785 |
| B61 |  | METERING |
| C61 |  | QTY |
| D61 |  | UNIT |
| E61 |  | TOTAL |
| AQ61 | AN61*3000 | 14118.159 |
| AR61 |  | 1 |
| AS61 |  | 1500, 1600 |
| AT61 |  | korea |
| BB61 |  | CT 600/5A |
| BC61 |  | 900 |
| B62 |  | PM2120 |
| C62 |  | 1 |
| D62 |  | 15000 |
| E62 | D62*C62 | 15000 |
| AQ62 | AN62*3000 | 17647.69875 |
| AR62 |  | 1 |
| AS62 |  | 1600 |
| AT62 |  | korea |
| BB62 |  | CT 800/5A |
| BC62 |  | 1200 |
| B63 |  | CT |
| C63 |  | 3 |
| D63 | IFERROR(VLOOKUP($E$25,$BB$47:$BB$72:$BC$47:$BC$72,2,FALSE),0) | 560 |
| E63 | D63*C63 | 1680 |
| AQ63 | AN63*3000 | 28236.318 |
| AR63 |  | 2 |
| AS63 |  | 2500, 3000 |
| AT63 |  | korea |
| BB63 |  | CT 1000/5A |
| BC63 |  | 1300 |
| B64 |  | MCB |
| C64 |  | 1 |
| D64 |  | 820 |
| E64 | D64*C64 | 820 |
| AQ64 | AN64*3000 | 31765.857750000003 |
| AR64 |  | 3 |
| AS64 |  | 3200 |
| AT64 |  | korea |
| BB64 |  | CT 1200/5A |
| BC64 |  | 1500 |
| B65 |  | PT |
| C65 |  | 1 |
| D65 |  | 2500 |
| E65 | IF(OR($G$5=$AW$38,$G$5=$AW$39,$G$5=$AW$40,$G$5=$AW$41),D65*C65,0) | 0 |
| AQ65 | AN65*3000 | 42354.477 |
| AR65 |  | 3 |
| AS65 |  | 4000 |
| AT65 |  | korea |
| BB65 |  | CT 1500/5A |
| BC65 |  | 1850 |
| B66 |  | WIRING AND OTHERS |
| C66 |  | 1 |
| D66 |  | 1500 |
| E66 | D66*C66 | 1500 |
| AQ66 | AN66*3000 | 56472.636 |
| AR66 |  | 4 |
| AS66 |  | 5000 |
| AT66 |  | korea |
| BB66 |  | CT 1600/5A |
| BC66 |  | 2000 |
| B67 |  | TOTAL |
| C67 |  | (blank) |
| D67 |  | (blank) |
| E67 | SUM(E62:E66) | 19000 |
| AQ67 | AN67*3000 | 70590.795 |
| AR67 |  | 4 |
| AS67 |  | 6300 |
| AT67 |  | korea |
| BB67 |  | CT 2000/5A |
| BC67 |  | 2450 |
| B68 |  | (blank) |
| C68 |  | (blank) |
| D68 |  | (blank) |
| E68 |  | (blank) |
| BB68 |  | CT 2500/5A |
| BC68 |  | 2850 |
| B69 |  | ACESSORIES |
| C69 |  | QTY |
| D69 |  | UNIT |
| E69 |  | TOTAL |
| BB69 |  | CT 3000/5A |
| BC69 |  | 3400 |
| B70 |  | WITH OUT PILOT LIGHT |
| C70 |  | 1 |
| D70 | IF($B$70=$AJ$71,0,200) | 0 |
| E70 | D70*C70 | 0 |
| BB70 |  | CT 4000/5A |
| BC70 |  | 4000 |
| B71 | IF(AND($B$5=$AS$27,$E$12=$AO$85),"VIEWING GLASS",IF(AND($B$5=$AS$27,$E$12=$AO$86),"VIEWING GLASS",IF(AND($B$5=$AS$27,$E$12=$AO$87),"VIEWING GLASS",IF(AND($B$5=$AS$26,$E$12=$AO$85),"VIEWING GLASS",IF(AND($B$5=$AS$26,$E$12=$AO$86),"VIEWING GLASS",IF(AND($B$5=$AS$26,$E$12=$AO$87),"VIEWING GLASS",IF(OR($B$5=$AS$25,$B$5=$AS$28),IF(OR($E$12=$AO$85,$E$12=$AO$86,$E$12=$AO$87),IF($B$70=$AJ$70,"VIEWING GLASS"),"NO VIEWING GLASS")))))))) | False |
| C71 |  | 1 |
| D71 | IF($B$71="NO VIEWING GLASS",0,IF($B$71="VIEWING GLASS",IF(OR($B$8=$AS$15,$B$8=$BB$34,$B$8=$BH$20,$B$8=$BE$50,$B$8=$BE$51),750,IF($B$71="VIEWING GLASS",IF(OR($B$8=$AS$16,$B$8=$BH$21,$B$8=$BB$35,$B$8=$BE$52),1500,IF($B$71="VIEWING GLASS",IF(OR($B$8=$AS$17,$B$8=$AS$18,$B$8=$BH$22,$B$8=$BH$23,$B$8=$BB$36,$B$8=$BB$37,$B$8=$BE$53,$B$8=$BE$54),3000,IF($B$71="VIEWING GLASS",IF(OR($B$8=$AS$19,$B$8=$BH$24,$B$8=$BB$38,$B$8=$BE$55,$B$8=$BE$56),6000,9000))))))))) | False |
| E71 | D71*C71 | 0 |
| BB71 |  | CT 5000/5A |
| BC71 |  | 5200 |
| B72 |  | TOTAL |
| C72 |  | (blank) |
| D72 |  | (blank) |
| E72 | SUM(E70:E71) | 0 |
| BB72 |  | CT 6000/5A |
| BC72 |  | 5800 |
| B73 |  | (blank) |
| C73 |  | (blank) |
| D73 |  | (blank) |
| E73 |  | (blank) |
| B74 |  | ACCESSORIES & OTHERS |
| C74 |  | QTY |
| D74 |  | UNIT |
| E74 |  | TOTAL |
| B75 |  | (blank) |
| C75 |  | 1 |
| D75 |  | 0 |
| E75 | D75*C75 | 0 |
| B76 |  | (blank) |
| C76 |  | 1 |
| D76 |  | 0 |
| E76 | D76*C76 | 0 |
| B77 |  | (blank) |
| C77 |  | 1 |
| D77 |  | 0 |
| E77 | D77*C77 | 0 |
| B78 |  | (blank) |
| C78 |  | 1 |
| D78 |  | 0 |
| E78 | D78*C78 | 0 |
| B79 |  | (blank) |
| C79 |  | 1 |
| D79 |  | 0 |
| E79 | D79*C79 | 0 |
| B80 |  | (blank) |
| C80 |  | 1 |
| D80 |  | 0 |
| E80 | D80*C80 | 0 |
| B81 |  | (blank) |
| C81 |  | 1 |
| D81 |  | 0 |
| E81 | D81*C81 | 0 |
| Z81 |  | (blank) |
| B82 |  | (blank) |
| C82 |  | 1 |
| D82 |  | 0 |
| E82 | D82*C82 | 0 |
| Z82 |  | (blank) |
| B83 |  | (blank) |
| C83 |  | 1 |
| D83 |  | 0 |
| E83 | D83*C83 | 0 |
| Z83 |  | (blank) |
| B84 |  | (blank) |
| C84 |  | 1 |
| D84 |  | 0 |
| E84 | D84*C84 | 0 |
| Z84 |  | (blank) |
| AQ84 | VLOOKUP($E$12,$AO$84:$AP$87,2,FALSE) | 3065725 |
| AR84 |  | NEMA 1 |
| AS84 | 0 | 0 |
| AT84 | VLOOKUP($E$12,$AR$84:$AS$87,2,FALSE) | 556 |
| B85 |  | (blank) |
| C85 |  | 1 |
| D85 |  | 0 |
| E85 | D85*C85 | 0 |
| Z85 |  | (blank) |
| AR85 |  | NEMA 12 |
| AS85 | C29*D29 | 556 |
| B86 |  | (blank) |
| C86 |  | 1 |
| D86 |  | 0 |
| E86 | D86*C86 | 0 |
| Z86 |  | (blank) |
| AR86 |  | NEMA 3R |
| AS86 | AS85 | 556 |
| B87 |  | (blank) |
| C87 |  | 1 |
| D87 |  | 0 |
| E87 | D87*C87 | 0 |
| Z87 |  | (blank) |
| AR87 |  | NEMA 4X |
| AS87 | AS86 | 556 |
| B88 |  | (blank) |
| C88 |  | 1 |
| D88 |  | 0 |
| E88 | D88*C88 | 0 |
| Z88 | IF($E$12=$AO$85,", w/ rubber,",IF($E$12=$AO$84,",",", w/ canopy, w/ rubber,")) | , w/ canopy, w/ rubber, |
| B89 |  | (blank) |
| C89 |  | 1 |
| D89 |  | 0 |
| E89 | D89*C89 | 0 |
| Z89 | IF(OR($G$5=$AW$36,$G$5=$AW$37,$G$5=$AW$35),"w/ neutral bus, w/ grounding bus", "w/ grounding bus") | w/ neutral bus, w/ grounding bus |
| B90 |  | (blank) |
| C90 |  | 1 |
| D90 |  | 0 |
| E90 | D90*C90 | 0 |
| Z90 | IF(OR($D$21=$AJ$26,$D$21=$AJ$27,$D$21=$AJ$28),"Hairline finished","powder coated finished") | powder coated finished |
| B91 |  | (blank) |
| C91 |  | 1 |
| D91 |  | 0 |
| E91 | D91*C91 | 0 |
| Z91 |  | PANELBOARD |
| B92 |  | (blank) |
| C92 |  | 1 |
| D92 |  | 0 |
| E92 | D92*C92 | 0 |
| Z92 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&" complete w/ universal lugs." | Fabricated and assembled in NEMA 3R enclosure using G.I. 1.5mm ( ga # 16 ), w/ neutral bus, w/ grounding bus, w/ canopy, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished complete w/ universal lugs. |
| B93 |  | (blank) |
| C93 |  | 1 |
| D93 |  | 0 |
| E93 | D93*C93 | 0 |
| Z93 |  | (blank) |
| B94 |  | (blank) |
| C94 |  | 1 |
| D94 |  | 0 |
| E94 | D94*C94 | 0 |
| Z94 |  | (blank) |
| B95 |  | (blank) |
| C95 |  | 1 |
| D95 |  | 0 |
| E95 | D95*C95 | 0 |
| Z95 |  | ATS |
| B96 |  | (blank) |
| C96 |  | 1 |
| D96 |  | 0 |
| E96 | D96*C96 | 0 |
| Z96 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ intelligence system, w/ pilot light, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&", complete w/ universal lugs." | Fabricated and assembled in NEMA 3R enclosure using G.I. 1.5mm ( ga # 16 ), w/ intelligence system, w/ pilot light, w/ neutral bus, w/ grounding bus, w/ canopy, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| B97 |  | (blank) |
| C97 |  | 1 |
| D97 |  | 0 |
| E97 | D97*C97 | 0 |
| Z97 |  | (blank) |
| B98 |  | (blank) |
| C98 |  | 1 |
| D98 |  | 0 |
| E98 | D98*C98 | 0 |
| Z98 |  | (blank) |
| B99 |  | (blank) |
| C99 |  | 1 |
| D99 |  | 0 |
| E99 | D99*C99 | 0 |
| Z99 |  | (blank) |
| B100 |  | (blank) |
| C100 |  | 1 |
| D100 |  | 0 |
| E100 | D100*C100 | 0 |
| Z100 |  | MTS |
| B101 |  | (blank) |
| C101 |  | 1 |
| D101 |  | 0 |
| E101 | D101*C101 | 0 |
| Z101 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ mechanical interlock, w/ pilot light, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&", complete w/ universal lugs." | Fabricated and assembled in NEMA 3R enclosure using G.I. 1.5mm ( ga # 16 ), w/ mechanical interlock, w/ pilot light, w/ neutral bus, w/ grounding bus, w/ canopy, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| B102 |  | (blank) |
| C102 |  | 1 |
| D102 |  | 0 |
| E102 | D102*C102 | 0 |
| Z102 |  | (blank) |
| B103 |  | (blank) |
| C103 |  | 1 |
| D103 |  | 0 |
| E103 | D103*C103 | 0 |
| Z103 |  | (blank) |
| B104 |  | (blank) |
| C104 |  | 1 |
| D104 |  | 0 |
| E104 | D104*C104 | 0 |
| Z104 |  | FREE STANDING |
| B105 |  | TOTAL |
| C105 |  | (blank) |
| D105 |  | (blank) |
| E105 | SUM(E75:E104) | 0 |
| Z105 |  | PANELBOARD |
| B106 |  | (blank) |
| C106 |  | (blank) |
| D106 |  | (blank) |
| E106 |  | (blank) |
| Z106 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ extension bus, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&" complete w/ universal lugs." | Fabricated and assembled in NEMA 3R enclosure using G.I. 1.5mm ( ga # 16 ), w/ extension bus, w/ neutral bus, w/ grounding bus, w/ canopy, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished complete w/ universal lugs. |
| Z107 |  | (blank) |
| Z108 |  | (blank) |
| Z109 |  | ATS |
| Z110 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ intelligence system, w/ pilot light, w/ extensions bus, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&", complete w/ universal lugs." | Fabricated and assembled in NEMA 3R enclosure using G.I. 1.5mm ( ga # 16 ), w/ intelligence system, w/ pilot light, w/ extensions bus, w/ neutral bus, w/ grounding bus, w/ canopy, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| Z111 |  | (blank) |
| Z112 |  | (blank) |
| Z113 |  | (blank) |
| Z114 |  | MTS |
| Z115 | "Fabricated and assembled in "& E12&" enclosure using "& D21&", w/ mechanical interlock, w/ pilot light, w/ extension bus, "& Z89&""& Z88&""& Z87&" w/ baseplate, w/ deadfront, "& Z90&", complete w/ universal lugs." | Fabricated and assembled in NEMA 3R enclosure using G.I. 1.5mm ( ga # 16 ), w/ mechanical interlock, w/ pilot light, w/ extension bus, w/ neutral bus, w/ grounding bus, w/ canopy, w/ rubber, w/ baseplate, w/ deadfront, powder coated finished, complete w/ universal lugs. |
| Z116 |  | (blank) |

## ENCLOSURE B14:F42

| Cell | Original formula | Cached sample |
| --- | --- | --- |
| B14 |  | 1 |
| C14 |  | 5 SIDES |
| D14 | VLOOKUP($B$5,$L$52:$M$55,2,FALSE) | 6359000 |
| E14 |  | (blank) |
| F14 |  | (blank) |
| B15 |  | 2 |
| C15 |  | COVER |
| D15 | VLOOKUP($B$5,$L$52:$N$55,3,FALSE) | 2378000 |
| E15 |  | (blank) |
| F15 |  | (blank) |
| B16 |  | 3 |
| C16 |  | CANOPY |
| D16 | IF(OR($B$5=$L$54,$B$5=$L$55),(100+D11+100+50+100)*(100+D9+100),0) | 0 |
| E16 |  | (blank) |
| F16 |  | (blank) |
| B17 |  | 4 |
| C17 |  | DEADFRONT |
| D17 |  | (blank) |
| E17 |  | (blank) |
| F17 |  | (blank) |
| B18 |  | 5 |
| C18 |  | TOTAL AREA(mm2) |
| D18 | SUM(D14:D17) | 8737000 |
| E18 | VLOOKUP($H$2,$H$14:$K$34,4,FALSE) | 0.0010514646600376244 |
| F18 | E18*D18 | 9186.646734748725 |
| B19 |  | 6 |
| C19 |  | TOTAL AREA(in2) |
| D19 | 0.001548*D18 | 13524.875999999998 |
| E19 |  | (blank) |
| F19 |  | (blank) |
| B20 |  | 7 |
| C20 |  | TOTAL WT(KGS) |
| D20 | VLOOKUP($H$2,$H$14:$M$35,6,FALSE)*D18 | 137.26161202185793 |
| E20 |  | (blank) |
| F20 |  | (blank) |
| B21 |  | (blank) |
| C21 |  | SUB TOTAL |
| D21 |  | (blank) |
| E21 |  | (blank) |
| F21 | SUM(F14:F19) | 9186.646734748725 |
| B22 |  | 8 |
| C22 |  | PAINT(in2) |
| D22 | D19 | 13524.875999999998 |
| E22 |  | 0.8 |
| F22 | IF($H$5=$L$59,0,E22*D22) | 10819.9008 |
| B23 |  | 9 |
| C23 |  | HOT DIPPED GALVANIZED |
| D23 | D20 | 137.26161202185793 |
| E23 |  | 37 |
| F23 |  | (blank) |
| B24 |  | 10 |
| C24 |  | SELFTAPPING SCREW |
| D24 |  | 4 |
| E24 |  | 2 |
| F24 |  | (blank) |
| B25 |  | 11 |
| C25 |  | PUSH LOCK (optional) |
| D25 |  | 2 |
| E25 |  | 450 |
| F25 | E25*D25 | 900 |
| B26 |  | 12 |
| C26 |  | HINGES |
| D26 | IF(D10>=2000,4,2) | 4 |
| E26 | IF(D10>=2000,250,100) | 250 |
| F26 | E26*D26 | 1000 |
| B27 |  | 13 |
| C27 |  | RUBBER |
| D27 | D9+D9+D10+D10 | 6200 |
| E27 |  | 0.2 |
| F27 | IF($B$5=$L$52,0,D27*E27) | 1240 |
| B28 |  | 14 |
| C28 |  | LABOR COST |
| D28 |  | 1 |
| E28 | IF($B$2=$K$57,F21*0.6,F21*0.45) | 5511.9880408492345 |
| F28 | E28*D28 | 5511.9880408492345 |
| B29 |  | 15 |
| C29 |  | DEPRECIATION (SHAFTING) |
| D29 |  | 2 |
| E29 |  | 550 |
| F29 | E29*D29 | 1100 |
| B30 |  | 16 |
| C30 |  | CUTTING |
| D30 |  | 10 |
| E30 |  | 20 |
| F30 | E30*D30 | 200 |
| B31 |  | 17 |
| C31 |  | BENDING |
| D31 |  | 10 |
| E31 |  | 20 |
| F31 | E31*D31 | 200 |
| B32 |  | 18 |
| C32 | IF($B$2=$K$57,"BASEPLATE","BACKBOARD") | BASEPLATE |
| D32 | D9*D10 | 2200000 |
| E32 | IF($B$2=$K$57,E18,K36) | 0.0010514646600376244 |
| F32 | E32*D32 | 2313.2222520827736 |
| B33 |  | 19 |
| C33 |  | OTHERS (floor Mounting) |
| D33 |  | 1 |
| E33 |  | 1500 |
| F33 | IF(D10>=2000,E33*D33,0) | 1500 |
| B34 |  | 20 |
| C34 |  | CONTIGENCIES |
| D34 |  | 1 |
| E34 | 0.05*F21 | 459.33233673743626 |
| F34 | IF(D10>=2000,E33*D33,0) | 1500 |
| B35 |  | (blank) |
| C35 |  | SUB TOTAL |
| D35 |  | (blank) |
| E35 |  | (blank) |
| F35 | SUM(F22:F34) | 26285.11109293201 |
| B36 |  | GRAND TOTAL |
| C36 |  | (blank) |
| D36 |  | (blank) |
| E36 |  | (blank) |
| F36 | F35+F21 | 35471.75782768073 |
| B37 |  | OVERHEAD (.05) |
| C37 |  | (blank) |
| D37 |  | (blank) |
| E37 |  | (blank) |
| F37 | 0.05*F36+0.12*F38 | 3901.8933610448803 |
| B38 |  | MARK UP(15-30%) (.05) |
| C38 |  | (blank) |
| D38 |  | (blank) |
| E38 |  | (blank) |
| F38 | 0.5*F36 | 17735.878913840366 |
| B39 |  | SUB TOTAL |
| C39 |  | (blank) |
| D39 |  | (blank) |
| E39 |  | (blank) |
| F39 | SUM(F36:F38) | 57109.53010256598 |
| B40 |  | COMMISSION 5% + 1% |
| C40 |  | (blank) |
| D40 |  | (blank) |
| E40 |  | (blank) |
| F40 | F41-F39 | 24475.51290109971 |
| B41 |  | GRAND TOTAL (.90) |
| C41 |  | (blank) |
| D41 |  | (blank) |
| E41 |  | (blank) |
| F41 | F39/0.7 | 81585.04300366569 |
| B42 |  | SELLING |
| C42 |  | (blank) |
| D42 |  | (blank) |
| E42 |  | 0.7 |
| F42 | F41/E42 | 116550.06143380814 |

## PULLBOX B17:F44

| Cell | Original formula | Cached sample |
| --- | --- | --- |
| B17 |  | 1 |
| C17 |  | 5 SIDES |
| D17 | VLOOKUP($B$5,$H$29:$K$37,4,FALSE) | 2045200 |
| E17 |  | (blank) |
| F17 |  | (blank) |
| B18 |  | 2 |
| C18 |  | CANOPY |
| D18 | IF(OR($B$5=$H$33,$B$5=$H$36,$B$5=$H$34,$B$5=$H$35),(100+D14+100+50+100)*(100+D13+100),0) | 0 |
| E18 |  | (blank) |
| F18 |  | (blank) |
| B19 |  | 3 |
| C19 |  | COVER |
| D19 | VLOOKUP($B$5,$H$29:$L$37,5,FALSE) | 761600 |
| E19 |  | (blank) |
| F19 |  | (blank) |
| B20 |  | 4 |
| C20 |  | TOTAL AREA(mm2) |
| D20 | SUM(D17:D19) | 2806800 |
| E20 | VLOOKUP($H$5,$H$53:$K$73,4,FALSE) | 0.0007944772910507928 |
| F20 | E20*D20 | 2229.9388605213653 |
| B21 |  | 5 |
| C21 |  | TOTAL AREA(in2) |
| D21 | 0.001548*D20 | 4344.926399999999 |
| E21 |  | (blank) |
| F21 |  | (blank) |
| B22 |  | 6 |
| C22 |  | TOTAL WT(KGS) |
| D22 | VLOOKUP($H$5,$H$53:$M$73,6,FALSE)*D20 | 40.261475409836066 |
| E22 |  | (blank) |
| F22 |  | (blank) |
| B23 |  | SUB TOTAL |
| C23 |  | (blank) |
| D23 |  | (blank) |
| E23 |  | (blank) |
| F23 | SUM(F17:F21) | 2229.9388605213653 |
| B24 |  | 7 |
| C24 |  | PAINT(in2) |
| D24 | D21 | 4344.926399999999 |
| E24 |  | 0.8 |
| F24 | IF($B$8=$H$39,E24*D24,0) | 3475.9411199999995 |
| B25 |  | 8 |
| C25 |  | HOT DIPPED GALVANIZED |
| D25 | D22 | 40.261475409836066 |
| E25 |  | 37 |
| F25 | IF($B$8=$H$40,E25*D25,0) | 0 |
| B26 |  | 9 |
| C26 |  | SELF TAPPING SCREW |
| D26 |  | 4 |
| E26 |  | 8 |
| F26 | VLOOKUP($B$5,$H$29:$N$36,7,FALSE) | 32 |
| B27 |  | 10 |
| C27 |  | PUSH LOCK |
| D27 |  | 1 |
| E27 |  | 200 |
| F27 | VLOOKUP($B$5,$H$29:$O$36,8,FALSE) | 0 |
| B28 |  | 11 |
| C28 |  | HINGES |
| D28 | IF(D12>=2000,4,2) | 4 |
| E28 | IF(D12>=2000,250,100) | 250 |
| F28 | VLOOKUP($B$5,$H$29:$I$36,2,FALSE) | 0 |
| B29 |  | 12 |
| C29 |  | RUBBER |
| D29 | VLOOKUP($B$5,$H$29:$J$37,3,FALSE) | 0 |
| E29 |  | 0.2 |
| F29 | E29*D29 | 0 |
| B30 |  | 13 |
| C30 |  | LABOR COST |
| D30 |  | 1 |
| E30 | VLOOKUP($B$5,$H$29:$M$37,6,FALSE) | 557.4847151303413 |
| F30 | E30*D30 | 557.4847151303413 |
| B31 |  | 14 |
| C31 |  | DEPRECIATION |
| D31 |  | (blank) |
| E31 |  | (blank) |
| F31 | E31*D31 | 0 |
| B32 |  | 15 |
| C32 |  | CUTTING |
| D32 |  | 10 |
| E32 |  | 20 |
| F32 | E32*D32 | 200 |
| B33 |  | 16 |
| C33 |  | BENDING |
| D33 |  | 10 |
| E33 |  | 20 |
| F33 | E33*D33 | 200 |
| B34 |  | 17 |
| C34 |  | OTHERS |
| D34 |  | 1 |
| E34 | E30*0.15 | 83.6227072695512 |
| F34 | IF(OR(D12>=2000,D13>=2000),E34*D34,0) | 83.6227072695512 |
| B35 |  | 18 |
| C35 |  | CONTIGENCIES |
| D35 |  | 1 |
| E35 | 0.05*F23 | 111.49694302606827 |
| F35 | IF(OR(D12>=2000,D13>=2000),E35*D35,0) | 111.49694302606827 |
| B36 |  | SUB TOTAL |
| C36 |  | (blank) |
| D36 |  | (blank) |
| E36 |  | (blank) |
| F36 | SUM(F24:F35) | 4660.54548542596 |
| B37 |  | COST COMPUTATION |
| C37 |  | (blank) |
| D37 |  | (blank) |
| E37 |  | (blank) |
| F37 |  | (blank) |
| B38 |  | GRAND TOTAL |
| C38 |  | (blank) |
| D38 |  | (blank) |
| E38 |  | (blank) |
| F38 | F36+F23 | 6890.484345947325 |
| B39 |  | OVERHEAD |
| C39 |  | (blank) |
| D39 |  | (blank) |
| E39 |  | (blank) |
| F39 | 0.03*F38+0.12*F40 | 330.7432486054716 |
| B40 |  | MARK UP(15-30%) |
| C40 |  | (blank) |
| D40 |  | (blank) |
| E40 |  | 0.15 |
| F40 | E40*F38 | 1033.5726518920987 |
| B41 |  | SUB TOTAL |
| C41 |  | (blank) |
| D41 |  | (blank) |
| E41 |  | (blank) |
| F41 | SUM(F38:F40) | 8254.800246444895 |
| B42 |  | COMMISSION 5% + 1% |
| C42 |  | (blank) |
| D42 |  | (blank) |
| E42 |  | (blank) |
| F42 | F43-F41 | 3537.7715341906696 |
| B43 |  | GRAND TOTAL |
| C43 |  | (blank) |
| D43 |  | (blank) |
| E43 |  | (blank) |
| F43 | F41/0.7 | 11792.571780635564 |
| B44 |  | SELLING |
| C44 |  | (blank) |
| D44 |  | (blank) |
| E44 |  | 0.7 |
| F44 | F43/E44 | 16846.531115193666 |

## SPECIAL FABRICATE B8:E17

| Cell | Original formula | Cached sample |
| --- | --- | --- |
| B8 |  | TOTAL AREA MM² |
| C8 | C4*C5 | 54000 |
| D8 |  | (blank) |
| E8 |  | (blank) |
| B9 |  | UNIT COST |
| C9 | C8*C7 | 42.81107229239451 |
| D9 |  | (blank) |
| E9 |  | (blank) |
| B10 |  | TOTAL AREA INCH² |
| C10 | 0.001548*(C8) | 83.592 |
| D10 |  | (blank) |
| E10 |  | (blank) |
| B11 |  | TOTAL AREA MM² |
| C11 | H24*C8 | 0.7377049180327869 |
| D11 |  | (blank) |
| E11 |  | (blank) |
| B12 | IF(OR(B2=G15,B2=G16,B2=G17,B2=G18,B2=G19,B2=G20,B2=G21,B2=G22,B2=G23),G28,IF(OR(B2=G12,B2=G13,B2=G14),G27,G26)) | POWDER COATED |
| C12 | VLOOKUP($B$12,$G$26:$H$28,2,FALSE) | 12.5388 |
| D12 |  | (blank) |
| E12 |  | (blank) |
| B13 |  | LABOR |
| C13 |  | 250 |
| D13 |  | (blank) |
| E13 |  | (blank) |
| B14 |  | PUNCHING |
| C14 |  | 42 |
| D14 |  | 3 |
| E14 | D14*C14 | 126 |
| B15 |  | BENDING |
| C15 |  | 2 |
| D15 |  | 15 |
| E15 | D15*C15 | 30 |
| B16 |  | TOTAL |
| C16 | C9+C12+C13+E14+E15 | 461.34987229239454 |
| D16 |  | (blank) |
| E16 |  | (blank) |
| B17 |  | GRAND TOTAL |
| C17 | _xlfn.CEILING.MATH(C16*1.3,5) | 600 |
| D17 |  | (blank) |
| E17 |  | (blank) |

## CABLETRAY B18:F51

| Cell | Original formula | Cached sample |
| --- | --- | --- |
| B18 |  | 1 |
| C18 |  | BODY |
| D18 | IF($B$2=$AC$40,0,VLOOKUP($B$4,AC170:$AJ$177,8,FALSE)) | 585600 |
| E18 |  | (blank) |
| F18 |  | (blank) |
| B19 |  | 2 |
| C19 |  | CONNECTOR |
| D19 | IF($B$2=$AC$40,0,VLOOKUP($B$4,$AC$170:$AK$177,9,FALSE)) | 32000 |
| E19 |  | (blank) |
| F19 |  | (blank) |
| B20 |  | 3 |
| C20 |  | SIDE RAIL(mm2) |
| D20 | IF($B$2=$AC$40,VLOOKUP($B$4,$AC$50:$AJ$57,8,FALSE),0) | 0 |
| E20 |  | (blank) |
| F20 |  | (blank) |
| B21 |  | 4 |
| C21 |  | RUNG(mm2) |
| D21 | IF($B$2=$AC$40,VLOOKUP($B$4,$AC$50:$AK$57,9,FALSE),IF($B$2=$AC$42,VLOOKUP($B$4,$AC$181:$AL$188,10,FALSE),0)) | 0 |
| E21 |  | (blank) |
| F21 |  | (blank) |
| B22 |  | 5 |
| C22 |  | connector(mm2) |
| D22 | IF($B$2=$AC$40,((C11+40)*160)*2,0) | 0 |
| E22 |  | (blank) |
| F22 |  | (blank) |
| B23 |  | 6 |
| C23 |  | SEPARATOR |
| D23 | IF($I$6=$AL$49,VLOOKUP($B$4,$AC$50:$AN$57,10,FALSE),0) | 122025 |
| E23 |  | (blank) |
| F23 |  | (blank) |
| B24 |  | 7 |
| C24 |  | WIRE MESH |
| D24 | IF($I$8=$AM$49,VLOOKUP($B$4,$AC$50:$AN$57,11,FALSE),0) | 0 |
| E24 | L27 | 0.0005208333333333333 |
| F24 | E24*D24 | 0 |
| B25 |  | 8 |
| C25 |  | COVER(mm2) |
| D25 | IF($I$2=$AC$46,VLOOKUP($B$4,$AC$50:$AN$57,12,FALSE),0) | 341600 |
| E25 |  | (blank) |
| F25 |  | (blank) |
| B26 |  | (blank) |
| C26 |  | TOTAL AREA(mm2) |
| D26 | D20+D21+D22+D25+D23+D18+D19 | 1081225 |
| E26 | AC39 | 0.0006758935769954314 |
| F26 | E26*D26 | 730.7930327868853 |
| B27 |  | (blank) |
| C27 |  | TOTAL AREA(in2) |
| D27 | 0.001548*(D26+D24) | 1673.7362999999998 |
| E27 |  | (blank) |
| F27 |  | (blank) |
| B28 |  | (blank) |
| C28 |  | TOTAL WT(KGS) |
| D28 | AD39*D26 | 10.708854166666667 |
| E28 |  | (blank) |
| F28 |  | (blank) |
| B29 |  | (blank) |
| C29 |  | SUB TOTAL |
| D29 |  | (blank) |
| E29 |  | (blank) |
| F29 | F26+F24 | 730.7930327868853 |
| B30 |  | POWDER COATED OR HOT DIPPED GALVANIZED FINISHED |
| C30 |  | (blank) |
| D30 |  | (blank) |
| E30 |  | (blank) |
| F30 | AD69 | 1338.98904 |
| B31 |  | DELIVERY CHARGE FOR HOT DIPPED GALVANIZED FINISHED |
| C31 |  | (blank) |
| D31 |  | (blank) |
| E31 |  | (blank) |
| F31 | IF($B$6=$AC$67,200,0) | 0 |
| B32 |  | 9 |
| C32 |  | SELF TAPPING |
| D32 | IF(OR($B$4=$AC$171,$B$4=$AC$172,$B$4=$AC$175,$B$4=$AC$176,$B$4=$AC$177),4,6) | 6 |
| E32 |  | 1 |
| F32 | IF($B$2=$AC$40,0,E32*D32) | 6 |
| B33 |  | 10 |
| C33 |  | SHANK BOLT/NUT |
| D33 |  | 6 |
| E33 | VLOOKUP($B$6,AN30:$AP$33,3,FALSE) | 15 |
| F33 | E33*D33 | 90 |
| B34 |  | 11 |
| C34 |  | Labor Cost |
| D34 |  | 1 |
| E34 | IF($B$2=$AC$40,VLOOKUP($B$4,$AC$50:$AP$57,14,FALSE),IF($B$2=$AC$41,VLOOKUP($B$4,$AC$170:$AP$177,14,FALSE),IF($B$2=$AC$42,VLOOKUP($B$4,$AC$181:$AP$188,14,FALSE),0))) | 150 |
| F34 | E34*D34 | 150 |
| B35 |  | 12 |
| C35 |  | PERFORATED |
| D35 |  | 1 |
| E35 | LOOKUP($C$10,$Q$107:$R$131) | 500 |
| F35 | IF($I$8=$AJ$41,E35*D35,0) | 500 |
| B36 |  | 13 |
| C36 |  | PUNCHING |
| D36 | IF($B$2=$AC$41,40,35) | 40 |
| E36 |  | 2.5 |
| F36 | E36*D36 | 100 |
| B37 |  | 14 |
| C37 |  | Cutting(pts) |
| D37 | IF($B$2=$AC$41,8,28) | 8 |
| E37 |  | 20 |
| F37 | E37*D37 | 160 |
| B38 |  | 15 |
| C38 |  | Bending(pts) |
| D38 | IF($B$2=$AC$41,8,35) | 8 |
| E38 |  | 20 |
| F38 | E38*D38 | 160 |
| B39 |  | 16 |
| C39 |  | CLIP TYPE |
| D39 |  | 10 |
| E39 |  | 75 |
| F39 |  | (blank) |
| B40 |  | 17 |
| C40 |  | Others |
| D40 |  | 6 |
| E40 |  | 8 |
| F40 | E40*D40 | 48 |
| B41 |  | 18 |
| C41 |  | contingencies (mtls) |
| D41 |  | 1 |
| E41 | 0.1*F29 | 73.07930327868853 |
| F41 |  | (blank) |
| B42 |  | SUB TOTAL |
| C42 |  | (blank) |
| D42 |  | (blank) |
| E42 |  | (blank) |
| F42 | SUM(F30:F41) | 2552.98904 |
| B43 |  | COST COMPUTATION: |
| C43 |  | (blank) |
| D43 |  | (blank) |
| E43 |  | (blank) |
| F43 |  | (blank) |
| B44 |  | GRAND TOTAL |
| C44 |  | (blank) |
| D44 |  | (blank) |
| E44 |  | (blank) |
| F44 | F42+F29 | 3283.7820727868852 |
| B45 |  | Overhead |
| C45 |  | (blank) |
| D45 |  | (blank) |
| E45 |  | 0.05 |
| F45 | E45*F44 | 164.18910363934427 |
| B46 |  | MARK UP(10-30%) |
| C46 |  | (blank) |
| D46 |  | (blank) |
| E46 | IF($B$2=$AC$41,0.12,0.15) | 0.12 |
| F46 | E46*F44 | 394.0538487344262 |
| B47 |  | Taxes(13%) |
| C47 |  | (blank) |
| D47 |  | 1 |
| E47 | IF($B$2=$AC$40,VLOOKUP($B$4,$AC$50:$AQ$57,15,FALSE),VLOOKUP($B$4,$AC$170:$AQ$177,15,FALSE)) | 130.96210330386884 |
| F47 | E47*D47 | 130.96210330386884 |
| B48 |  | SUB TOTAL |
| C48 |  | (blank) |
| D48 |  | (blank) |
| E48 |  | (blank) |
| F48 | SUM(F44:F47) | 3972.9871284645246 |
| B49 |  | COMMISSION 5% + 1% |
| C49 |  | (blank) |
| D49 |  | (blank) |
| E49 |  | (blank) |
| F49 | F50-F48 | 1702.7087693419394 |
| B50 |  | GRAND TOTAL |
| C50 |  | (blank) |
| D50 |  | (blank) |
| E50 |  | (blank) |
| F50 | F48/0.7 | 5675.695897806464 |
| B51 |  | SELLING |
| C51 |  | (blank) |
| D51 |  | (blank) |
| E51 | 0.8*0.9*0.97 | 0.6984 |
| F51 | ROUND(F50/E51,0) | 8127 |

## CABLETRAY M2:O14

| Cell | Original formula | Cached sample |
| --- | --- | --- |
| M2 |  | COVER |
| N2 |  | (blank) |
| O2 | IF($I$2=$AC$47,0,_xlfn.CEILING.MATH(AL34,5)) | 1025 |
| M3 |  | (blank) |
| N3 |  | (blank) |
| O3 |  | (blank) |
| M4 |  | CONNECTOR |
| N4 |  | (blank) |
| O4 | _xlfn.CEILING.MATH(AU34,5) | 545 |
| M5 |  | (blank) |
| N5 |  | (blank) |
| O5 |  | (blank) |
| M6 |  | HANGER |
| N6 |  | (blank) |
| O6 | _xlfn.CEILING.MATH(AZ34,5) | 470 |
| M7 |  | (blank) |
| N7 |  | (blank) |
| O7 |  | (blank) |
| M8 |  | END CAP |
| N8 |  | (blank) |
| O8 | _xlfn.CEILING.MATH(BI34,5) | 520 |
| M9 |  | (blank) |
| N9 |  | (blank) |
| O9 |  | (blank) |
| M10 |  | (blank) |
| N10 |  | (blank) |
| O10 |  | (blank) |
| M11 |  | W |
| N11 |  | (blank) |
| O11 |  | H |
| M12 |  | 40 |
| N12 |  | (blank) |
| O12 |  | 190 |
| M13 |  | (blank) |
| N13 |  | (blank) |
| O13 |  | (blank) |
| M14 |  | STOPPER |
| N14 |  | (blank) |
| O14 | IF($M$14=$BB$68,_xlfn.CEILING.MATH(BI56,5),_xlfn.CEILING.MATH(BI77,5)) | 320 |

## MC_BREAKER_BUSBAR B18:F66

| Cell | Original formula | Cached sample |
| --- | --- | --- |
| B18 |  | SIZE |
| C18 |  | (blank) |
| D18 |  | METRIC(MM) |
| E18 |  | (blank) |
| F18 |  | IN |
| B19 |  | W |
| C19 |  | (blank) |
| D19 | K36 | 325 |
| E19 |  | (blank) |
| F19 | 0.03936*D19 | 12.792 |
| B20 |  | H |
| C20 |  | (blank) |
| D20 | K20+300 | 300 |
| E20 |  | (blank) |
| F20 | 0.03936*D20 | 11.808 |
| B21 |  | D |
| C21 |  | (blank) |
| D21 | M20+250 | 250 |
| E21 |  | (blank) |
| F21 | 0.03936*D21 | 9.84 |
| B22 |  | (blank) |
| C22 |  | (blank) |
| D22 |  | (blank) |
| E22 |  | (blank) |
| F22 |  | (blank) |
| B23 |  | NO |
| C23 |  |  DESCRIPTION |
| D23 |  | QTY |
| E23 |  | UNIT COST |
| F23 |  | AMOUNT |
| B24 |  | 1 |
| C24 |  | 5 SIDES |
| D24 | 2*(D20*D21)+2*(D19*D21)+(D20*D19) | 410000 |
| E24 |  | (blank) |
| F24 | E24*D24 | 0 |
| B25 |  | 2 |
| C25 |  | COVER |
| D25 | D19*D20*2 | 195000 |
| E25 | IF(B2=AH46,IF(OR(B6=Z42,B6=Z43,B6=Z44,B6=Z45,B6=Z46,B6=Z47,B6=Z48,B6=Z49,B6=Z50,B6=Z51),Z71,Z70),IF(OR(B6=Z42,B6=Z43,B6=Z44,B6=Z45,B6=Z46,B6=Z47,B6=Z48,B6=Z49,B6=Z50,B6=Z51),Z64,Z63)) | G.I. 1.5mm ( ga # 16 ) |
| F25 |  | (blank) |
| B26 |  | 3 |
| C26 |  | CANOPY |
| D26 | (165+D19)*(65+D19) | 191100 |
| E26 |  | (blank) |
| F26 |  | (blank) |
| B27 |  | (blank) |
| C27 |  | TOTAL AREA(mm2) |
| D27 | VLOOKUP($B$2,$AH$43:$AI$46,2,FALSE) | 605000 |
| E27 | VLOOKUP($E$25,$Z$60:$AG$71,6,FALSE) | 0.0008194444444444445 |
| F27 | E27*D27 | 495.7638888888889 |
| B28 |  | (blank) |
| C28 |  | TOTAL AREA(in2) |
| D28 | 0.001548*D27 | 936.54 |
| E28 |  | (blank) |
| F28 |  | (blank) |
| B29 |  | SUB TOTAL |
| C29 |  | (blank) |
| D29 |  | (blank) |
| E29 |  | (blank) |
| F29 | SUM(F24:F28) | 495.7638888888889 |
| B30 |  | (blank) |
| C30 |  | (blank) |
| D30 |  | (blank) |
| E30 |  | (blank) |
| F30 |  | (blank) |
| B31 |  | 4 |
| C31 |  | PAINT(in2) |
| D31 | D28 | 936.54 |
| E31 |  | 0.35 |
| F31 | E31*D31 | 327.789 |
| B32 |  | 5 |
| C32 |  | RUBBER |
| D32 | (D19+D20)*2 | 1250 |
| E32 |  | 0.27 |
| F32 | VLOOKUP($B$2,$AH$43:$AJ$46,3,FALSE) | 337.5 |
| B33 |  | 6 |
| C33 |  | Push lock |
| D33 |  | 2 |
| E33 |  | 400 |
| F33 | E33*D33 | 800 |
| B34 |  | 7 |
| C34 |  | Hinges(CYLINDRICAL) |
| D34 |  | 4 |
| E34 |  | 60 |
| F34 | E34*D34 | 240 |
| B35 |  | 9 |
| C35 |  | Labor Cost |
| D35 | (0.25*F29) | 123.94097222222223 |
| E35 | (0.25*F29)+(F42*0.25) | 198.94097222222223 |
| F35 |  | (blank) |
| B36 |  | 10 |
| C36 |  | Depreciation M/C(5% of Plates) |
| D36 |  | (blank) |
| E36 |  | (blank) |
| F36 | E36*D36 | 0 |
| B37 |  | 11 |
| C37 |  | Cutting |
| D37 |  | 14 |
| E37 |  | 15 |
| F37 | E37*D37 | 210 |
| B38 |  | 12 |
| C38 |  | Bending |
| D38 |  | 14 |
| E38 |  | 15 |
| F38 | E38*D38 | 210 |
| B39 |  | 13 |
| C39 |  | Others |
| D39 |  | 1 |
| E39 |  | (blank) |
| F39 | E39*D39 | 0 |
| B40 |  | 14 |
| C40 |  | contingencies (utilities) 5% of plate |
| D40 |  | 1 |
| E40 | 0.05*F29 | 24.788194444444446 |
| F40 | E40*D40 | 24.788194444444446 |
| B41 |  | SUB TOTAL |
| C41 |  | (blank) |
| D41 |  | (blank) |
| E41 |  | (blank) |
| F41 | SUM(F31:F39) | 2125.2889999999998 |
| B42 |  | BUSBAR |
| C42 |  | (blank) |
| D42 | (D19-200) | 125 |
| E42 | IFERROR(VLOOKUP($B$6,Z28:$AA$51,2,FALSE),0) | 0.8 |
| F42 | VLOOKUP($B$10,$Z$54:$AA$55,2,FALSE) | 300 |
| B43 |  | BREAKER |
| C43 |  | (blank) |
| D43 |  | (blank) |
| E43 |  | (blank) |
| F43 | IF(OR($B$14=$AF$30,$B$14=$AF$31),($R$34*0.01),R34) | 0 |
| B44 |  | LUGS FOR BUSBAR GUTTER BRANCHES X 1 |
| C44 |  | (blank) |
| D44 |  | (blank) |
| E44 |  | (blank) |
| F44 | IF($B$14=$AF$30,0,T34*2) | 0 |
| B45 |  | LUGS FOR BUSBAR GUTTER MAIN |
| C45 |  | (blank) |
| D45 |  | (blank) |
| E45 |  | (blank) |
| F45 | IFERROR(VLOOKUP($B$6,$Z$28:$AB$51,3,FALSE),0) | 800 |
| B46 |  | 3 |
| C46 |  | (blank) |
| D46 |  | POLE |
| E46 |  | (blank) |
| F46 |  | (blank) |
| B47 | B46+1 | 4 |
| C47 |  | (blank) |
| D47 |  | (blank) |
| E47 |  | (blank) |
| F47 |  | (blank) |
| B48 |  | (blank) |
| C48 |  | (blank) |
| D48 |  | (blank) |
| E48 |  | (blank) |
| F48 |  | (blank) |
| B49 |  | BREAKER GUTTER |
| C49 |  | (blank) |
| D49 |  | (blank) |
| E49 |  | (blank) |
| F49 |  | (blank) |
| B50 |  | ENCLOSURE |
| C50 |  | (blank) |
| D50 |  | (blank) |
| E50 |  | (blank) |
| F50 | IF($B$14=$AF$32,0,F41+F29) | 2621.0528888888884 |
| B51 |  | GRAND TOTAL |
| C51 |  | (blank) |
| D51 |  | (blank) |
| E51 |  | (blank) |
| F51 | F44+F43+D35+F50 | 2744.9938611111106 |
| B52 |  | OVERHEAD |
| C52 |  | (blank) |
| D52 |  | (blank) |
| E52 |  | (blank) |
| F52 | 0.03*F51+0.12*F53 | 148.22966849999995 |
| B53 |  | MARK UP(15-20%) |
| C53 |  | (blank) |
| D53 |  | (blank) |
| E53 |  | (blank) |
| F53 | (0.2*(F29+F41+D35))+(0.15*F43) | 548.9987722222221 |
| B54 |  | TOTAL |
| C54 |  | (blank) |
| D54 |  | (blank) |
| E54 |  | (blank) |
| F54 | SUM(F51:F53) | 3442.222301833333 |
| B55 |  | COMMISSION 5% + 1% |
| C55 |  | (blank) |
| D55 |  | (blank) |
| E55 |  | (blank) |
| F55 | F56-F54 | 219.7163171382981 |
| B56 |  | GRAND TOTAL |
| C56 |  | (blank) |
| D56 |  | (blank) |
| E56 |  | (blank) |
| F56 | F54/0.94 | 3661.938618971631 |
| B57 |  | SELLING |
| C57 |  | (blank) |
| D57 |  | (blank) |
| E57 |  | 0.7 |
| F57 | F56/E57 | 5231.340884245187 |
| B58 |  | (blank) |
| C58 |  | (blank) |
| D58 |  | (blank) |
| E58 |  | (blank) |
| F58 |  | (blank) |
| B59 |  | BUSBAR GUTTER |
| C59 |  | (blank) |
| D59 |  | (blank) |
| E59 |  | (blank) |
| F59 |  | (blank) |
| B60 |  | GRAND TOTAL |
| C60 |  | (blank) |
| D60 |  | (blank) |
| E60 |  | (blank) |
| F60 | F45+F42+F41+F29+E35+F44 | 3919.9938611111106 |
| B61 |  | OVERHEAD |
| C61 |  | (blank) |
| D61 |  | (blank) |
| E61 |  | (blank) |
| F61 | 0.03*F60+0.12*F62 | 199.67966849999996 |
| B62 |  | MARK UP(15-20%) |
| C62 |  | (blank) |
| D62 |  | (blank) |
| E62 |  | (blank) |
| F62 | (0.2*(F29+F41+E35))+(0.15*(F45)) | 683.9987722222221 |
| B63 |  | TOTAL |
| C63 |  | (blank) |
| D63 |  | (blank) |
| E63 |  | (blank) |
| F63 | SUM(F60:F62) | 4803.672301833333 |
| B64 |  | COMMISSION 5% + 1% |
| C64 |  | (blank) |
| D64 |  | (blank) |
| E64 |  | (blank) |
| F64 | F65-F63 | 306.61738096808494 |
| B65 |  | GRAND TOTAL |
| C65 |  | (blank) |
| D65 |  | (blank) |
| E65 |  | (blank) |
| F65 | F63/0.94 | 5110.289682801418 |
| B66 |  | SELLING |
| C66 |  | (blank) |
| D66 |  | (blank) |
| E66 |  | 0.7 |
| F66 | F65/E66 | 7300.413832573455 |
