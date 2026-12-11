(function () {
  var AMB = [
    { id: 'dorm', label: 'Dormitorio', phrase: 'un dormitorio', f: 1 },
    { id: 'living', label: 'Living o comedor', phrase: 'un living', f: 1 },
    { id: 'bano', label: 'Baño', phrase: 'un baño', f: 1.2 },
    { id: 'lav', label: 'Lavadero', phrase: 'un lavadero', f: 1.3 },
    { id: 'sotano', label: 'Sótano o cochera', phrase: 'un sótano', f: 1.3 },
    { id: 'depto', label: 'Depto completo', phrase: 'un depto', f: 1 }
  ];
  var NIV = [
    { id: 'leve', label: 'Leve', hint: 'Ventanas empañadas a la mañana', f: 1 },
    { id: 'media', label: 'Media', hint: 'Olor a humedad o ropa que no seca', f: 1.2 },
    { id: 'alta', label: 'Alta', hint: 'Manchas de moho o paredes húmedas', f: 1.4 }
  ];
  var MOD = [
    { id: 'OL08', l: 8, cap: 20, img: 'img/ol08.webp', url: 'https://seklou.com/producto/deshumidificador-seklou-ol08/' },
    { id: 'OL12', l: 12, cap: 35, img: 'img/ol12.webp', url: 'https://seklou.com/producto/deshumidificador-seklou-con-compresor-105-mts-cubicos-absorbe-humedad/' },
    { id: 'OL20', l: 20, cap: 70, img: 'img/ol20.webp', url: 'https://seklou.com/producto/deshumidificador-seklou-con-compresor-210-mts-cubicos-absorbe-humedad/' },
    { id: 'OL40', l: 40, cap: 100, img: 'img/ol40.webp', url: 'https://seklou.com/producto/deshumidificador-seklou-con-compresor-300-mts-cubicos-absorbe-humedad/' }
  ];

  var CHIP = 'font:inherit;font-size:15px;padding:11px 16px;min-height:44px;border-radius:999px;cursor:pointer;';
  var CHIP_ON = CHIP + 'border:1px solid #0E2A47;background:#0E2A47;color:#FFFFFF;font-weight:700;';
  var CHIP_OFF = CHIP + 'border:1px solid #C9DDEE;background:#FFFFFF;color:#0E2A47;font-weight:500;';
  var NIV_B = 'flex:1 1 150px;text-align:left;font:inherit;padding:12px 14px;border-radius:16px;cursor:pointer;color:#0E2A47;';
  var NIV_ON = NIV_B + 'border:2px solid #1F6FBF;background:#E6F2FB;';
  var NIV_OFF = NIV_B + 'border:2px solid #DCE7F1;background:#FFFFFF;';
  var PILL = 'flex:1 1 0;text-align:center;font-size:13px;padding:8px 0;border-radius:999px;';
  var PILL_ON = PILL + 'font-weight:700;background:#00B0F1;color:#0E2A47;';
  var PILL_OFF = PILL + 'font-weight:500;background:#163A5E;color:#B9D3E8;';
  var ROUND = 'width:44px;height:44px;flex:0 0 44px;border-radius:50%;border:1px solid #C9DDEE;background:#FFFFFF;color:#0E2A47;font:inherit;font-size:22px;font-weight:700;cursor:pointer;';

  function template(uid) {
    var ambs = AMB.map(function (a) { return '<button type="button" data-amb="' + a.id + '">' + a.label + '</button>'; }).join('');
    var nivs = NIV.map(function (n) {
      return '<button type="button" data-niv="' + n.id + '"><span style="display:block;font-size:16px;font-weight:700;margin-bottom:4px">' + n.label + '</span><span style="display:block;font-size:13px;line-height:1.35;color:#2D3748">' + n.hint + '</span></button>';
    }).join('');
    var pills = MOD.map(function (m) { return '<span data-pill="' + m.id + '">' + m.id + '</span>'; }).join('');
    return '' +
      '<div style="font-family:\'Google Sans Flex\',\'Figtree\',system-ui,sans-serif;color:#0E2A47;width:100%;box-sizing:border-box;background:#FFFFFF;border:1px solid #DCE7F1;border-radius:28px;overflow:hidden;display:flex;flex-wrap:wrap">' +
        '<div class="pad" style="flex:1 1 380px;min-width:0;padding:36px 40px;display:flex;flex-direction:column;gap:26px">' +
          '<div>' +
            '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:12px">' +
              '<label for="' + uid + '" style="font-size:15px;font-weight:700">1 · ¿Cuántos m² tiene el ambiente?</label>' +
              '<span data-m2 style="font-size:30px;font-weight:700;letter-spacing:-0.02em;color:#1F6FBF;white-space:nowrap"></span>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:12px">' +
              '<button type="button" data-step="-5" aria-label="Restar 5 m²" style="' + ROUND + '">−</button>' +
              '<input id="' + uid + '" data-range type="range" min="5" max="120" step="5" value="20" style="flex:1 1 auto;min-width:0;accent-color:#1F6FBF;height:44px">' +
              '<button type="button" data-step="5" aria-label="Sumar 5 m²" style="' + ROUND + '">+</button>' +
            '</div>' +
            '<p style="margin:6px 0 0;font-size:13px;color:#4A5568">No sabés los metros: largo por ancho. Un dormitorio común tiene entre 9 y 16 m².</p>' +
          '</div>' +
          '<div><p style="margin:0 0 12px;font-size:15px;font-weight:700">2 · ¿Qué ambiente es?</p><div style="display:flex;flex-wrap:wrap;gap:8px">' + ambs + '</div></div>' +
          '<div><p style="margin:0 0 12px;font-size:15px;font-weight:700">3 · ¿Cuánta humedad notás?</p><div style="display:flex;flex-wrap:wrap;gap:10px">' + nivs + '</div></div>' +
        '</div>' +
        '<div class="pad" style="flex:1 1 340px;min-width:0;position:relative;overflow:hidden;background:#0E2A47;color:#FFFFFF;padding:36px 40px;display:flex;flex-direction:column;gap:18px">' +
          '<div class="ring" aria-hidden="true" style="position:absolute;width:300px;height:300px;right:-120px;top:-130px;border:30px solid #00B0F1;border-radius:50%"></div>' +
          '<div style="position:relative;display:flex;align-items:center;gap:22px">' +
            '<div style="flex:0 0 132px;width:132px;height:132px;border-radius:50%;background:#FFFFFF;display:flex;align-items:center;justify-content:center;overflow:hidden"><img data-img src="" alt="" style="height:104px;width:auto;display:block"></div>' +
            '<div><p style="margin:0 0 4px;font-size:14px;color:#B9D3E8">Te recomendamos el</p><p data-id style="margin:0;font-size:56px;line-height:1;font-weight:700;letter-spacing:-0.03em"></p><p data-spec style="margin:8px 0 0;font-size:14px;color:#B9D3E8"></p></div>' +
          '</div>' +
          '<div style="position:relative;display:flex;gap:6px">' + pills + '</div>' +
          '<div data-ok style="position:relative">' +
            '<div style="display:flex;justify-content:space-between;font-size:14px;color:#B9D3E8;margin-bottom:8px"><span>Uso estimado de su capacidad</span><span data-pct style="color:#FFFFFF;font-weight:700"></span></div>' +
            '<div style="height:10px;background:#163A5E;border-radius:999px;overflow:hidden"><div data-bar style="height:10px;width:0;background:#00B0F1;border-radius:999px;transition:width .25s"></div></div>' +
            '<p data-why style="margin:12px 0 0;font-size:15px;line-height:1.5;color:#E3F1FB"></p>' +
          '</div>' +
          '<p data-over style="position:relative;margin:0;font-size:15px;line-height:1.5;color:#E3F1FB;background:#163A5E;border-radius:14px;padding:14px 16px;display:none"></p>' +
          '<p style="position:relative;margin:0;font-size:13px;color:#B9D3E8">Todos los modelos traen compresor, ionizador y WiFi.</p>' +
          '<div style="position:relative;display:flex;flex-wrap:wrap;gap:10px;margin-top:auto">' +
            '<a data-wa href="#" target="_blank" rel="noopener" style="flex:1 1 auto;text-align:center;background:#FFFFFF;color:#0E2A47;font-weight:700;font-size:15px;padding:14px 18px;border-radius:999px;text-decoration:none">Consultar por WhatsApp</a>' +
            '<a data-link href="#" target="_blank" rel="noopener" style="flex:1 1 auto;text-align:center;border:2px solid #00B0F1;color:#FFFFFF;font-weight:700;font-size:15px;padding:12px 18px;border-radius:999px;text-decoration:none"></a>' +
          '</div>' +
          '<p style="position:relative;margin:0;font-size:12px;line-height:1.4;color:#9FB9D0">Cálculo orientativo. El resultado real depende de la temperatura, la humedad y las condiciones del lugar.</p>' +
        '</div>' +
      '</div>';
  }

  function mount(el, i) {
    var st = { m2: 20, amb: 'dorm', niv: 'media' };
    var uid = 'calc-m2-' + i;
    el.innerHTML = template(uid);
    var q = function (s) { return el.querySelector(s); };
    var qa = function (s) { return Array.prototype.slice.call(el.querySelectorAll(s)); };
    var range = q('[data-range]');

    function update() {
      var a = AMB.filter(function (x) { return x.id === st.amb; })[0];
      var n = NIV.filter(function (x) { return x.id === st.niv; })[0];
      var need = st.m2 * a.f * n.f;
      var m = MOD.filter(function (x) { return x.cap >= need; })[0];
      var over = !m;
      if (!m) m = MOD[3];
      var pct = Math.min(100, Math.round((need / m.cap) * 100));
      var margen = pct <= 60 ? 'con margen de sobra' : pct <= 85 ? 'con buen margen' : 'cerca de su máximo';
      var niv = n.label.toLowerCase();
      q('[data-m2]').textContent = st.m2 + ' m²';
      range.value = st.m2;
      qa('[data-amb]').forEach(function (b) { b.setAttribute('style', b.getAttribute('data-amb') === st.amb ? CHIP_ON : CHIP_OFF); });
      qa('[data-niv]').forEach(function (b) { b.setAttribute('style', b.getAttribute('data-niv') === st.niv ? NIV_ON : NIV_OFF); });
      qa('[data-pill]').forEach(function (p) { p.setAttribute('style', p.getAttribute('data-pill') === m.id ? PILL_ON : PILL_OFF); });
      var img = q('[data-img]');
      img.src = m.img; img.alt = 'Deshumidificador Seklou ' + m.id;
      q('[data-id]').textContent = m.id;
      q('[data-spec]').textContent = 'Hasta ' + m.l + ' L por día · hasta ' + m.cap + ' m²';
      q('[data-ok]').style.display = over ? 'none' : 'block';
      q('[data-over]').style.display = over ? 'block' : 'none';
      q('[data-pct]').textContent = pct + ' %';
      q('[data-bar]').style.width = pct + '%';
      q('[data-why]').textContent = 'Para ' + a.phrase + ' de ' + st.m2 + ' m² con humedad ' + niv + ', trabaja ' + margen + '.';
      q('[data-over]').textContent = 'Para ' + a.phrase + ' de ' + st.m2 + ' m² con humedad ' + niv + ' conviene sumar un segundo equipo. Escribinos y lo vemos juntos.';
      var msg = 'Hola, quiero consultar por el ' + m.id + ' para ' + a.phrase + ' de ' + st.m2 + ' m²';
      q('[data-wa]').href = 'https://wa.me/5491122518650?text=' + encodeURIComponent(msg);
      var link = q('[data-link]');
      link.href = m.url; link.textContent = 'Ver el ' + m.id;
    }

    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-amb],[data-niv],[data-step]');
      if (!b) return;
      if (b.hasAttribute('data-amb')) st.amb = b.getAttribute('data-amb');
      if (b.hasAttribute('data-niv')) st.niv = b.getAttribute('data-niv');
      if (b.hasAttribute('data-step')) st.m2 = Math.min(120, Math.max(5, st.m2 + Number(b.getAttribute('data-step'))));
      update();
    });
    range.addEventListener('input', function () { st.m2 = Number(range.value); update(); });
    update();
  }

  Array.prototype.slice.call(document.querySelectorAll('[data-calc]')).forEach(mount);
})();
