// Karakter dan ikon piksel digambar dari teks (tanpa file gambar).
const PALETTE = { h:"#2a1b2e", s:"#ffd9c2", e:"#3a2330", b:"#ff8fab", w:"#ffffff", p:"#e05a92", d:"#a8366a", r:"#e8344e", y:"#ffd54a", k:"#5a1f45", l:"#ffc4da" };
const SPRITES = {
  boy: ["....hhhhhh....","..hhhhhhhhhh..",".hhhhhhhhhhhh.",".hhhshhhshhhh.",".hhssssssssh..",".hsseessees s.","..sbssssssbs..","...ssseesss...","....ssssss....","..ppwwwwwwpp..",".pppwwwwwwppp.",".ppppwwwwpppp.",".sppppwwppppS.","..pppppppppp..","..dddd..dddd..","..dddd..dddd..","..kkkk..kkkk.."],
  girl:["....hhhhhh....","..hhhhhhhhhh..",".hhhhhhhhhhhh.",".hhhhhhhhhhhh.",".hhssshsssshh.",".hseesssseesh.",".hsbssssssbsh.",".hhsssrrssshh.",".hhhsssssshhh.",".hhpwwrrwwphh.",".hpppwrrwppph.",".spppppppppps.","...pppppppp...","..dddddddddd..",".dddddddddddd.","....ss..ss....","....kk..kk...."],
  heart:[".rr...rr.","rwrr.rrrr","rrrrrrrrr","rrrrrrrrr",".rrrrrrr.","..rrrrr..","...rrr...","....r...."],
  star: ["....y....","...yyy...","yyyyyyyyy",".yyeyeyy.","..yyyyy..",".yyy.yyy.",".y.....y."]
};
function sprite(name, size = 4) {
  const rows = SPRITES[name], c = document.createElement("canvas");
  c.width = Math.max(...rows.map(r => r.length)) * size; c.height = rows.length * size;
  const g = c.getContext("2d");
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    const col = PALETTE[ch.toLowerCase()];
    if (col) { g.fillStyle = col; g.fillRect(x * size, y * size, size, size); }
  }));
  c.className = "sprite " + name;
  return c.outerHTML.replace("<canvas", `<img src="${c.toDataURL()}"`).replace("</canvas>", "");
}
