(function(){
var HTML = "<div id=\"dgg\">\n  <div class=\"dgg-note\">\n    <b>내가 아는 동네는 어떻게 읽히는지, 실제 분석 화면 그대로 열어 보세요.</b>\n    지도에서 <b>깜빡거리는 입지분석 중심 지점</b>을 누르면 그 자리의 입지분석지도가 새 창으로 열립니다. 서울 곳곳에 계속 추가됩니다.\n    <span class=\"dim\">각 지점은 <b>그 주소 1곳 기준</b>입니다. 역세권 전체의 평균이 아닙니다.\n    공개본은 정밀 점수를 단위 반올림했고 유동인구는 빠져 있습니다. 유동인구와 요양기관 수는 계속 달라지므로 지난 자료로 판단하시면 안 됩니다.</span>\n  </div>\n\n  <div class=\"dgg-row\">\n    <aside class=\"dgg-side\">\n      <input id=\"dgg-q\" type=\"search\" placeholder=\"주소·역 이름 검색\">\n      <ul id=\"dgg-list\"></ul>\n      <label class=\"dgg-live\"><input type=\"checkbox\" id=\"dgg-livechk\"> 생활상권(카페·편의점 등)</label>\n      <div class=\"dgg-leg\">\n        <span><i style=\"background:#1e3a8a\"></i>의원</span><span><i style=\"background:#dc2626\"></i>병원급</span>\n        <span><i style=\"background:#16a34a\"></i>약국</span><span><i style=\"background:#0ea5e9\"></i>치과</span>\n        <span><i style=\"background:#7c3aed\"></i>한의원</span><span><i style=\"background:#9ca3af\"></i>생활상권</span>\n      </div>\n    </aside>\n    <div class=\"dgg-mapbox\"><div id=\"dgg-map\"></div></div>\n  </div>\n\n  <div class=\"dgg-cta\">\n    실제 개원 검토는 <b>점찍어 둔 자리</b>와 <b>그 자리와 경쟁하게 될 기존 의원 자리</b>를 같이 놓고 봐야 합니다.\n    그 비교까지 <a href=\"/consult\">분석 의뢰</a>로 해 드립니다.\n  </div>\n</div>\n\n<style>\n#dgg{max-width:1180px;margin:0 auto;font-family:'Pretendard','Malgun Gothic','맑은 고딕',sans-serif;color:#0f1117;box-sizing:border-box}\n#dgg *{box-sizing:border-box}\n.dgg-note{background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:12px 14px;font-size:13.5px;line-height:1.7;margin-bottom:12px}\n.dgg-note b{color:#b45309}\n.dgg-note .dim{display:block;margin-top:5px;color:#92857a;font-size:12px}\n.dgg-note .dim b{color:#7c2d12}\n.dgg-row{display:flex;gap:12px}\n.dgg-side{flex:0 0 238px;border:1px solid #e5e7eb;border-radius:10px;padding:11px;display:flex;flex-direction:column;background:#fff}\n#dgg-q{width:100%;border:1px solid #e5e7eb;border-radius:7px;padding:7px 9px;font-size:13px;margin-bottom:8px;font-family:inherit}\n#dgg-list{list-style:none;margin:0;padding:0;overflow-y:auto;max-height:392px;flex:1}\n#dgg-list li{margin:0 0 2px}\n#dgg-list label{display:flex;align-items:center;gap:7px;padding:6px 7px;border-radius:7px;cursor:pointer;font-size:13.5px}\n#dgg-list label:hover{background:#f3f4f6}\n#dgg-list .dot{width:9px;height:9px;border-radius:50%;flex:0 0 9px}\n#dgg-list .nm{font-weight:600;cursor:pointer}\n#dgg-list .sub{margin-left:auto;font-size:11.5px;color:#9ca3af;cursor:pointer;white-space:nowrap}\n#dgg .dgg-live{display:flex;align-items:center;gap:6px;font-size:12.5px;color:#4b5563;margin-top:9px;padding-top:9px;border-top:1px solid #f3f4f6;cursor:pointer}\n#dgg .dgg-leg{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;font-size:11px;color:#6b7280}\n#dgg .dgg-leg span{display:flex;align-items:center;gap:4px}\n#dgg .dgg-leg i{width:8px;height:8px;border-radius:50%;display:inline-block}\n.dgg-mapbox{flex:1;min-width:0}\n#dgg-map{width:100%;height:470px;border:1px solid #e5e7eb;border-radius:10px;background:#eef2f6}\n.dgg-cta{margin-top:12px;background:#0f172a;color:#e2e8f0;border-radius:10px;padding:13px 15px;font-size:13.5px;line-height:1.7}\n.dgg-cta b{color:#fff}\n.dgg-cta a{color:#c7f135;font-weight:700;text-decoration:underline}\n.dgg-iw{font-family:'Pretendard','Malgun Gothic','맑은 고딕',sans-serif;padding:11px 13px;min-width:206px}\n.dgg-iw .t{font-size:14.5px;font-weight:700;color:#0f172a;line-height:1.35}\n.dgg-iw .s{font-size:11.5px;color:#64748b;margin-top:3px}\n.dgg-iw .b{display:block;margin-top:9px;background:#1d4ed8;color:#fff;text-align:center;border-radius:7px;padding:8px 10px;font-size:13px;font-weight:700;text-decoration:none}\n.dgg-iw .b:hover{background:#1e40af}\n.dgg-iw .n{font-size:11px;color:#94a3b8;margin-top:6px;line-height:1.5}\n#dgg .dgg-pin{position:relative;cursor:pointer;filter:drop-shadow(0 2px 4px rgba(0,0,0,.4))}\n#dgg .dgg-pin svg{position:relative;display:block;animation:dgg-bob 1.6s ease-in-out infinite}\n#dgg .dgg-ring{position:absolute;left:50%;bottom:-8px;width:16px;height:16px;margin-left:-8px;border-radius:50%;opacity:0;animation:dgg-ring 2s cubic-bezier(.2,.6,.3,1) infinite;pointer-events:none}\n#dgg .dgg-ring.d2{animation-delay:1s}\n@keyframes dgg-ring{0%{transform:scale(.4);opacity:.65}70%{transform:scale(3.4);opacity:0}100%{transform:scale(3.4);opacity:0}}\n@keyframes dgg-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}\n@media (prefers-reduced-motion:reduce){#dgg .dgg-pin svg{animation:none}#dgg .dgg-ring{animation:none;opacity:.35;transform:scale(2.2)}}\n@media (max-width:860px){\n  .dgg-row{flex-direction:column}\n  .dgg-side{flex:none;width:100%}\n  #dgg-list{max-height:184px}\n  #dgg-map{height:360px}\n}\n</style>";
var mount = document.getElementById('dgg-mount');
if(!mount){ mount = document.createElement('div'); (document.currentScript ? document.currentScript.parentNode : document.body).appendChild(mount); }
mount.innerHTML = HTML;
(function(){
var DATA = [{"name":"사가정로 390","near":"사가정역 인근","area":"서울 중랑구 일대","lat":37.580525,"lon":127.087869,"radius":300,"base":"2026-12","medical":[[37.5804,127.0882,"약국"],[37.5805,127.0874,"의원"],[37.5809,127.0877,"의원"],[37.5801,127.088,"의원"],[37.581,127.0881,"의원"],[37.5805,127.0872,"치과의원"],[37.5801,127.0874,"의원"],[37.5802,127.0885,"치과의원"],[37.5804,127.0886,"치과의원"],[37.5809,127.0887,"의원"],[37.5803,127.0888,"한의원"],[37.5808,127.0889,"치과의원"],[37.5797,127.0874,"한의원"],[37.5811,127.0887,"한의원"],[37.58,127.087,"의원"],[37.5796,127.088,"약국"],[37.5798,127.0872,"의원"],[37.5813,127.0887,"의원"],[37.5803,127.0892,"약국"],[37.5794,127.0878,"약국"],[37.5808,127.0892,"의원"],[37.5799,127.0868,"의원"],[37.5803,127.0893,"의원"],[37.5795,127.0871,"약국"],[37.5794,127.0874,"치과의원"],[37.5807,127.0894,"의원"],[37.58,127.0864,"약국"],[37.5811,127.0862,"치과의원"],[37.5819,127.0885,"치과의원"],[37.5819,127.0888,"치과의원"],[37.5792,127.0867,"의원"],[37.5798,127.086,"약국"],[37.5791,127.0861,"한의원"],[37.5788,127.0865,"한의원"],[37.5807,127.0884,"의원"],[37.5788,127.0864,"한의원"],[37.5793,127.0857,"치과의원"],[37.5827,127.0886,"약국"],[37.5787,127.086,"치과의원"],[37.5829,127.0877,"약국"],[37.5831,127.0869,"약국"]],"living":[[37.5801,127.0903,"편의점"],[37.5825,127.0884,"편의점"],[37.5818,127.0881,"편의점"],[37.5812,127.0853,"편의점"],[37.5792,127.0876,"편의점"],[37.5822,127.0901,"편의점"],[37.5824,127.0868,"편의점"],[37.5795,127.0899,"편의점"],[37.5821,127.0891,"카페"],[37.5812,127.0867,"카페"],[37.5794,127.0869,"카페"],[37.5819,127.0854,"카페"],[37.5801,127.0883,"카페"],[37.5827,127.0867,"카페"],[37.5789,127.0884,"카페"],[37.5812,127.0882,"카페"],[37.5826,127.0881,"카페"],[37.5818,127.0884,"카페"],[37.5814,127.0882,"카페"],[37.5811,127.0882,"카페"],[37.5826,127.0878,"카페"],[37.5803,127.0846,"카페"],[37.5825,127.0868,"카페"],[37.5789,127.0862,"카페"],[37.5823,127.0885,"카페"],[37.5816,127.0887,"카페"],[37.5818,127.0882,"카페"],[37.5823,127.089,"카페"],[37.5814,127.0848,"카페"],[37.5809,127.0898,"카페"],[37.5798,127.0884,"카페"],[37.579,127.0898,"카페"],[37.5813,127.0852,"카페"],[37.5811,127.0906,"카페"],[37.5784,127.0859,"음식점"],[37.5807,127.0862,"음식점"],[37.5823,127.0896,"음식점"],[37.5812,127.0879,"음식점"],[37.5793,127.0855,"음식점"],[37.5791,127.0853,"음식점"],[37.5824,127.0866,"음식점"],[37.581,127.0867,"음식점"],[37.5818,127.0879,"음식점"],[37.5813,127.0876,"음식점"],[37.5812,127.0892,"음식점"],[37.5796,127.0898,"음식점"],[37.5792,127.0871,"음식점"],[37.5791,127.0865,"음식점"],[37.5815,127.0877,"음식점"],[37.5828,127.0877,"음식점"],[37.58,127.0889,"음식점"],[37.5811,127.0896,"음식점"],[37.5805,127.0866,"음식점"],[37.5817,127.0875,"음식점"],[37.5804,127.0879,"음식점"],[37.581,127.0887,"음식점"],[37.5802,127.0875,"음식점"],[37.5793,127.0873,"음식점"],[37.5804,127.0876,"음식점"],[37.5827,127.0869,"음식점"],[37.5811,127.0878,"음식점"],[37.5825,127.0879,"음식점"],[37.5816,127.0879,"음식점"],[37.5811,127.091,"음식점"],[37.5806,127.0911,"음식점"],[37.5799,127.0878,"음식점"],[37.5823,127.0894,"음식점"],[37.5805,127.0877,"베이커리"],[37.5817,127.0877,"베이커리"],[37.5828,127.0884,"베이커리"],[37.5811,127.0901,"베이커리"],[37.5816,127.0854,"베이커리"],[37.582,127.0889,"베이커리"],[37.5822,127.0888,"베이커리"],[37.5807,127.0884,"베이커리"],[37.5789,127.0858,"베이커리"],[37.583,127.0889,"베이커리"]],"top":[{"과":"비뇨의학과","등급":"우선 검토","new":false,"경쟁력":5},{"과":"정신건강의학과","등급":"우선 검토","new":false,"경쟁력":4},{"과":"산부인과","등급":"우선 검토","new":false,"경쟁력":2},{"과":"소아청소년과","등급":"우선 검토","new":false,"경쟁력":4},{"과":"내과","등급":"우선 검토","new":false,"경쟁력":2},{"과":"피부과","등급":"검토 가능","new":false,"경쟁력":4},{"과":"가정의학과","등급":"검토 가능","new":true,"경쟁력":5},{"과":"마취통증의학과","등급":"검토 가능","new":false,"경쟁력":1},{"과":"정형외과","등급":"검토 가능","new":false,"경쟁력":2},{"과":"이비인후과","등급":"검토 가능","new":false,"경쟁력":2},{"과":"안과","등급":"검토 가능","new":false,"경쟁력":2}],"age":[4,13,15,18,20,31],"hh":4},{"name":"왕산로 118","near":"제기동역 인근","area":"서울 동대문구 일대","lat":37.577968,"lon":127.03632,"radius":300,"base":"2026-12","medical":[[37.578,127.0363,"약국"],[37.5779,127.0363,"의원"],[37.5785,127.0365,"치과의원"],[37.5774,127.0366,"약국"],[37.5785,127.0372,"약국"],[37.5788,127.0362,"치과의원"],[37.5788,127.0365,"약국"],[37.5772,127.0357,"약국"],[37.5775,127.0375,"약국"],[37.5789,127.0371,"한의원"],[37.5784,127.0375,"한의원"],[37.579,127.0366,"약국"],[37.5786,127.0374,"한의원"],[37.579,127.037,"약국"],[37.5791,127.0368,"약국"],[37.5789,127.0373,"한의원"],[37.5791,127.0371,"한의원"],[37.5786,127.0376,"약국"],[37.5792,127.0366,"한의원"],[37.5789,127.0376,"약국"],[37.5791,127.0374,"약국"],[37.5793,127.0367,"약국"],[37.5793,127.037,"약국"],[37.5793,127.0371,"한의원"],[37.5784,127.0381,"한의원"],[37.5774,127.038,"정신병원"],[37.5786,127.038,"치과의원"],[37.5794,127.0368,"한의원"],[37.5793,127.0373,"약국"],[37.5795,127.0365,"약국"],[37.5791,127.0377,"약국"],[37.5792,127.0375,"한의원"],[37.5796,127.0365,"약국"],[37.579,127.038,"한의원"],[37.5794,127.0376,"한의원"],[37.5796,127.0372,"약국"],[37.5798,127.0363,"약국"],[37.5798,127.0365,"약국"],[37.5778,127.034,"의원"],[37.5796,127.0377,"한의원"],[37.5798,127.0372,"약국"],[37.5799,127.0368,"약국"],[37.5785,127.0387,"병원"],[37.5796,127.038,"한의원"],[37.58,127.0368,"한의원"],[37.5774,127.0388,"치과의원"],[37.5796,127.0382,"한의원"],[37.58,127.0375,"한의원"],[37.58,127.0377,"약국"],[37.5786,127.0392,"한의원"],[37.5802,127.0377,"한의원"],[37.5763,127.0386,"약국"],[37.5801,127.0382,"약국"],[37.5792,127.0393,"약국"],[37.5806,127.0369,"한의원"]],"living":[[37.5765,127.0366,"편의점"],[37.5798,127.0361,"편의점"],[37.5774,127.0331,"편의점"],[37.5791,127.0339,"편의점"],[37.5768,127.0391,"편의점"],[37.5786,127.0331,"편의점"],[37.5786,127.0337,"카페"],[37.5805,127.0373,"카페"],[37.5768,127.038,"카페"],[37.5767,127.038,"카페"],[37.5779,127.0331,"카페"],[37.578,127.0355,"카페"],[37.5766,127.034,"카페"],[37.5785,127.0354,"카페"],[37.5801,127.0364,"카페"],[37.5794,127.0364,"카페"],[37.5794,127.0373,"카페"],[37.5778,127.0351,"카페"],[37.5772,127.0335,"카페"],[37.5772,127.0374,"음식점"],[37.5768,127.0376,"음식점"],[37.58,127.0365,"음식점"],[37.5785,127.0332,"음식점"],[37.5795,127.0363,"음식점"],[37.5775,127.0373,"음식점"],[37.5764,127.0338,"음식점"],[37.5777,127.0386,"음식점"],[37.5778,127.0364,"음식점"],[37.5769,127.038,"음식점"],[37.5792,127.0362,"음식점"],[37.5776,127.0387,"음식점"],[37.5778,127.0385,"음식점"],[37.5759,127.0384,"음식점"],[37.5775,127.0339,"음식점"],[37.578,127.0387,"음식점"],[37.5771,127.0391,"음식점"],[37.5774,127.0375,"음식점"],[37.5774,127.0391,"음식점"],[37.5765,127.0391,"음식점"],[37.5766,127.0391,"음식점"],[37.5771,127.0365,"음식점"],[37.5779,127.033,"음식점"],[37.5774,127.0335,"음식점"],[37.5776,127.0388,"음식점"],[37.5799,127.0365,"음식점"],[37.5768,127.0366,"음식점"],[37.5761,127.038,"음식점"]],"top":[{"과":"소아청소년과","등급":"우선 검토","new":true,"경쟁력":5},{"과":"가정의학과","등급":"검토 가능","new":false,"경쟁력":5},{"과":"이비인후과","등급":"검토 가능","new":false,"경쟁력":4},{"과":"비뇨의학과","등급":"검토 가능","new":false,"경쟁력":3},{"과":"정신건강의학과","등급":"검토 가능","new":false,"경쟁력":3},{"과":"안과","등급":"신중 검토","new":false,"경쟁력":3},{"과":"피부과","등급":"신중 검토","new":false,"경쟁력":2},{"과":"산부인과","등급":"신중 검토","new":false,"경쟁력":1},{"과":"내과","등급":"신중 검토","new":false,"경쟁력":2},{"과":"마취통증의학과","등급":"신중 검토","new":false,"경쟁력":1},{"과":"정형외과","등급":"신중 검토","new":false,"경쟁력":1}],"age":[3,13,13,16,19,36],"hh":4},{"name":"이문로 29","near":"회기역 인근","area":"서울 동대문구 일대","lat":37.590312,"lon":127.055943,"radius":300,"base":"2026-12","medical":[[37.5903,127.0559,"치과의원"],[37.5902,127.0563,"의원"],[37.5901,127.0564,"약국"],[37.5904,127.0554,"약국"],[37.5908,127.0561,"의원"],[37.5905,127.0553,"한의원"],[37.5901,127.0566,"약국"],[37.59,127.0553,"치과의원"],[37.5898,127.0568,"치과의원"],[37.5898,127.0571,"치과의원"],[37.5902,127.0575,"약국"],[37.5889,127.0548,"한의원"],[37.589,127.0576,"약국"],[37.5917,127.058,"약국"],[37.5882,127.0556,"의원"],[37.591,127.0532,"의원"],[37.5893,127.0528,"약국"]],"living":[[37.5896,127.0572,"편의점"],[37.5893,127.0553,"편의점"],[37.5879,127.0562,"편의점"],[37.5898,127.0552,"편의점"],[37.5908,127.0543,"편의점"],[37.5912,127.057,"편의점"],[37.5897,127.0547,"편의점"],[37.5902,127.0578,"편의점"],[37.5912,127.0557,"편의점"],[37.5921,127.0568,"편의점"],[37.5922,127.0542,"편의점"],[37.5885,127.0584,"편의점"],[37.5924,127.0578,"편의점"],[37.5898,127.0562,"편의점"],[37.5906,127.0579,"편의점"],[37.5917,127.0582,"편의점"],[37.5898,127.0581,"편의점"],[37.588,127.0568,"카페"],[37.5885,127.0578,"카페"],[37.5889,127.054,"카페"],[37.5915,127.0551,"카페"],[37.588,127.0561,"카페"],[37.5913,127.0529,"카페"],[37.5914,127.0563,"카페"],[37.5902,127.0551,"카페"],[37.5915,127.0567,"카페"],[37.591,127.0537,"카페"],[37.5901,127.0555,"카페"],[37.5911,127.0555,"카페"],[37.5919,127.0544,"카페"],[37.5878,127.056,"카페"],[37.5912,127.0542,"카페"],[37.5917,127.0547,"카페"],[37.5925,127.0572,"카페"],[37.5898,127.0574,"카페"],[37.5895,127.0585,"카페"],[37.5913,127.057,"카페"],[37.5924,127.0568,"카페"],[37.5913,127.0562,"카페"],[37.5905,127.0542,"카페"],[37.5916,127.0534,"카페"],[37.5927,127.0575,"카페"],[37.5911,127.0539,"카페"],[37.5922,127.0541,"카페"],[37.5912,127.0528,"카페"],[37.5909,127.0567,"카페"],[37.5922,127.0543,"카페"],[37.5916,127.0572,"카페"],[37.5905,127.0581,"카페"],[37.5884,127.0541,"카페"],[37.5895,127.0531,"카페"],[37.5895,127.0559,"카페"],[37.5918,127.0574,"카페"],[37.5911,127.0553,"음식점"],[37.5909,127.0535,"음식점"],[37.5892,127.0561,"음식점"],[37.5918,127.0533,"음식점"],[37.5913,127.0563,"음식점"],[37.5909,127.0534,"음식점"],[37.5923,127.0537,"음식점"],[37.5904,127.0568,"음식점"],[37.5916,127.0533,"음식점"],[37.5898,127.0564,"음식점"],[37.5902,127.0547,"음식점"],[37.5921,127.0543,"음식점"],[37.5915,127.0571,"음식점"],[37.5913,127.0556,"음식점"],[37.591,127.0541,"음식점"],[37.59,127.0547,"음식점"],[37.5892,127.0563,"음식점"],[37.5923,127.0569,"음식점"],[37.5913,127.0565,"음식점"],[37.5907,127.0566,"음식점"],[37.5909,127.0552,"음식점"],[37.5916,127.0531,"음식점"],[37.591,127.055,"음식점"],[37.5914,127.0565,"음식점"],[37.5898,127.0589,"음식점"],[37.5911,127.0568,"음식점"],[37.5921,127.0575,"음식점"],[37.5897,127.0562,"음식점"],[37.5915,127.0533,"음식점"],[37.5902,127.0576,"음식점"],[37.5906,127.0538,"음식점"],[37.5902,127.0545,"음식점"],[37.5915,127.0539,"음식점"],[37.5911,127.0529,"음식점"],[37.5913,127.0545,"베이커리"],[37.5904,127.0547,"베이커리"],[37.5918,127.0566,"베이커리"],[37.591,127.0555,"베이커리"],[37.5915,127.0553,"베이커리"],[37.5911,127.0536,"베이커리"],[37.5908,127.0546,"베이커리"],[37.5927,127.0558,"베이커리"]],"top":[{"과":"소아청소년과","등급":"우선 검토","new":true,"경쟁력":5},{"과":"내과","등급":"우선 검토","new":false,"경쟁력":5},{"과":"피부과","등급":"우선 검토","new":false,"경쟁력":5},{"과":"비뇨의학과","등급":"검토 가능","new":false,"경쟁력":5},{"과":"이비인후과","등급":"검토 가능","new":false,"경쟁력":5},{"과":"정형외과","등급":"검토 가능","new":false,"경쟁력":5},{"과":"안과","등급":"검토 가능","new":false,"경쟁력":5},{"과":"산부인과","등급":"검토 가능","new":false,"경쟁력":4},{"과":"가정의학과","등급":"검토 가능","new":true,"경쟁력":5},{"과":"마취통증의학과","등급":"검토 가능","new":false,"경쟁력":4},{"과":"정신건강의학과","등급":"검토 가능","new":false,"경쟁력":2}],"age":[5,21,14,15,17,27],"hh":4}];
var REPORT = "https://hanmirr76github.github.io/dacomdacom-map/";
var RING = ['#1d4ed8','#b45309','#047857','#be123c','#6d28d9','#0e7490'];
var COLOR = {'의원':'#1e3a8a','병원':'#dc2626','약국':'#16a34a','치과':'#0ea5e9','한의원':'#7c3aed'};
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function fileOf(name){ return REPORT + encodeURIComponent(String(name).replace(/\s+/g,'_')) + '.html'; }

function boot(){
  if(!window.kakao || !window.kakao.maps){
    document.getElementById('dgg-map').innerHTML =
      '<div style="padding:28px;text-align:center;color:#64748b;font-size:13.5px;line-height:1.8">'
      +'지도를 불러오지 못했습니다.<br>잠시 후 새로고침해 주세요.</div>';
    return;
  }
  kakao.maps.load(function(){
    var map = new kakao.maps.Map(document.getElementById('dgg-map'),
      { center:new kakao.maps.LatLng(37.5665,126.9780), level:8 });
    map.addControl(new kakao.maps.ZoomControl(), kakao.maps.ControlPosition.RIGHT);

    var L=[], iw=null, showLive=false;

    function build(st,i){
      var c=RING[i%RING.length];
      var o={ circle:new kakao.maps.Circle({ center:new kakao.maps.LatLng(st.lat,st.lon),
                radius:st.radius, strokeWeight:2, strokeColor:c, strokeOpacity:0.85,
                fillColor:c, fillOpacity:0.07 }),
              dots:[], live:[], pin:null };
      (st.medical||[]).forEach(function(m){
        o.dots.push(new kakao.maps.Circle({ center:new kakao.maps.LatLng(m[0],m[1]),
          radius:11, strokeWeight:0, fillColor:(COLOR[m[2]]||'#475569'), fillOpacity:0.92 }));
      });
      (st.living||[]).forEach(function(m){
        o.live.push(new kakao.maps.Circle({ center:new kakao.maps.LatLng(m[0],m[1]),
          radius:7, strokeWeight:0, fillColor:'#9ca3af', fillOpacity:0.55 }));
      });
      var el=document.createElement('div');
      el.className='dgg-pin';
      el.style.cssText='transform:translate(-50%,-100%)';
      el.innerHTML='<span class="dgg-ring" style="background:'+c+'"></span>'
        +'<span class="dgg-ring d2" style="background:'+c+'"></span>'
        +'<svg width="30" height="39" viewBox="0 0 26 34"><path d="M13 0C5.8 0 0 5.8 0 13c0 9.8 13 21 13 21s13-11.2 13-21C26 5.8 20.2 0 13 0z" fill="'+c+'" stroke="#fff" stroke-width="1.6"/><circle cx="13" cy="13" r="5" fill="#fff"/></svg>';
      el.addEventListener('click', function(){ select(i); });
      o.pin=new kakao.maps.CustomOverlay({ position:new kakao.maps.LatLng(st.lat,st.lon), content:el, clickable:true, zIndex:5 });
      return o;
    }

    function paint(i){
      var on=document.getElementById('dgg-c'+i).checked, o=L[i];
      o.circle.setMap(on?map:null);
      o.pin.setMap(on?map:null);
      o.dots.forEach(function(d){ d.setMap(on?map:null); });
      o.live.forEach(function(d){ d.setMap((on&&showLive)?map:null); });
    }

    function select(i){
      var st=DATA[i];
      if(iw){ iw.close(); iw=null; }
      var html='<div class="dgg-iw">'
        +'<div class="t">'+esc(st.name)+'</div>'
        +'<div class="s">'+esc(st.near||st.area||'')+' · 반경 '+st.radius+'m · 기준 '+esc(st.base||'')+'</div>'
        +'<a class="b" href="'+fileOf(st.name)+'" target="_blank" rel="noopener">입지분석지도 열기 &rsaquo;</a>'
        +'<div class="n">이 주소 1곳 기준입니다. 공개본은 정밀 수치를 가렸습니다.</div>'
        +'</div>';
      iw=new kakao.maps.InfoWindow({ content:html, removable:true, zIndex:9 });
      iw.open(map, new kakao.maps.Marker({ position:new kakao.maps.LatLng(st.lat,st.lon), map:null }));
      map.setLevel(4);
      map.panTo(new kakao.maps.LatLng(st.lat,st.lon));
    }

    function fit(){
      var b=new kakao.maps.LatLngBounds(), any=false;
      DATA.forEach(function(st,i){ if(document.getElementById('dgg-c'+i).checked){
        var d=(st.radius+150)/111000;
        b.extend(new kakao.maps.LatLng(st.lat-d,st.lon-d*1.3));
        b.extend(new kakao.maps.LatLng(st.lat+d,st.lon+d*1.3)); any=true; } });
      if(any) map.setBounds(b,70,70,70,70);
    }

    var ul=document.getElementById('dgg-list');
    DATA.forEach(function(st,i){
      L[i]=build(st,i);
      var li=document.createElement('li');
      li.innerHTML='<label><input type="checkbox" id="dgg-c'+i+'" checked>'
        +'<span class="dot" style="background:'+RING[i%RING.length]+'"></span>'
        +'<span class="nm">'+esc(st.name)+'</span><span class="sub">'+esc(st.near||st.area)+'</span></label>';
      ul.appendChild(li);
      li.querySelector('input').addEventListener('change',function(){ paint(i); fit(); });
      li.querySelector('.nm').addEventListener('click',function(e){ e.preventDefault(); select(i); });
      li.querySelector('.sub').addEventListener('click',function(e){ e.preventDefault(); select(i); });
      paint(i);
    });
    document.getElementById('dgg-q').addEventListener('input',function(){
      var q=this.value.trim();
      [].forEach.call(ul.children,function(li,i){
        var hay=(DATA[i].name||'')+' '+(DATA[i].near||'')+' '+(DATA[i].area||'');
        li.style.display = (!q || hay.indexOf(q)>=0) ? '' : 'none';
      });
    });
    document.getElementById('dgg-livechk').addEventListener('change',function(){
      showLive=this.checked; DATA.forEach(function(_,i){ paint(i); });
    });
    fit();
  });
}
if(!document.getElementById('dgg-sdk')){
  var s=document.createElement('script'); s.id='dgg-sdk';
  s.src='https://dapi.kakao.com/v2/maps/sdk.js?appkey=c6d802cf591aa4b8178c46da87d3cb34&autoload=false';
  s.onload=boot; s.onerror=boot; document.head.appendChild(s);
}else{ boot(); }
})();
})();
