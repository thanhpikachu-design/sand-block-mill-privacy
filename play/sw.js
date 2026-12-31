// Network-first version check (ban.txt) -> F5 always loads newest build immediately; works 100% offline!
const CACHE = 'sbm-1.1.8-mybae4ol';
const CORE = ["./","icon-192.png","index.html","manifest.webmanifest","art/bd_block.webp","art/bd_cell.webp","art/bd_crank.webp","art/bd_dai.webp","art/bd_de.webp","art/bd_hand.webp","art/bd_hopper.webp","art/bd_hopper_back.webp","art/bd_hopper_front.webp","art/bd_ice.webp","art/bd_jar.webp","art/bd_key.webp","art/bd_khuyu_a.webp","art/bd_khuyu_b.webp","art/bd_lock.webp","art/bd_nap.webp","art/bd_ong.webp","art/bd_pipe.webp","art/bd_rail.webp","art/bd_shelf.webp","art/bd_voi.webp","art/bd_voi_hong.webp","art/coin.webp","art/ic_book.webp","art/ic_clock.webp","art/ic_crown.webp","art/ic_dong_ho.webp","art/ic_festival.webp","art/ic_flame.webp","art/ic_freeze.webp","art/ic_gear.webp","art/ic_gift.webp","art/ic_globe.webp","art/ic_hammer.webp","art/ic_hint.webp","art/ic_home.webp","art/ic_jar.webp","art/ic_key.webp","art/ic_la.webp","art/ic_lock.webp","art/ic_magnet.webp","art/ic_map.webp","art/ic_music.webp","art/ic_restore.webp","art/ic_sound.webp","art/ic_top.webp","art/ic_trash.webp","art/ic_user.webp","art/ic_voice.webp","art/ket_thang_2.webp","art/ket_thua_1.webp","art/kieu_0.webp","art/kieu_1.webp","art/kieu_2.webp","art/kieu_3.webp","art/milo_0.webp","art/milo_1.webp","art/milo_2.webp","art/milo_3.webp","art/milo_4.webp","art/milo_5.webp","art/nha_canh.webp","art/thang_canh.webp","art/truyen_2.webp","art/truyen_3.webp","assets/index-BRz0LCOK.js","assets/index-DxTw2Hkh.css","font/BeVietnamPro-OFL.txt","font/bvp-dam.woff2","font/bvp-vua.woff2","font/nunito-dam.woff2","font/Nunito-OFL.txt","font/nunito-vua.woff2","phim/kieu_0_poster.webp","phim/kieu_1_poster.webp","phim/kieu_2_poster.webp","phim/kieu_3_poster.webp","phim/nha_poster.webp","phim/thang_poster.webp","phim/thua_poster.webp","ui/bang_do.webp","ui/bien_ten.webp","ui/huy_hieu_ad_dong.webp","ui/khung_bang.webp","ui/khung_dong.webp","ui/khung_nhac.webp","ui/khung_o.webp","ui/khung_o_chon.webp","ui/khung_the.webp","ui/khung_tien.webp","ui/nut_cam.webp","ui/nut_choi_lon.webp","ui/nut_do.webp","ui/nut_go.webp","ui/nut_kem.webp","ui/nut_khoa.webp","ui/nut_la.webp","ui/nut_lap_lanh.webp","ui/nut_ngoc.webp","ui/nut_nha.webp","ui/nut_rang_cua.webp","ui/nut_vang.webp","ui/nut_vang_am.webp","ui/nut_vuong_go.webp","ui/nut_xam.webp","ui/nut_xanh.webp"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sbm-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.endsWith('/ban.txt') || r.mode === 'navigate') {
    e.respondWith(
      Promise.race([
        fetch(r, { cache: 'no-store' }).then(res => {
          if (res.ok && r.mode === 'navigate') {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put('./', copy));
          }
          return res;
        }),
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 2500))
      ]).catch(() => caches.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true, ignoreVary: true }))
    );
    return;
  }
  e.respondWith(
    caches.match(r, { ignoreSearch: true, ignoreVary: true }).then(hit => {
      if (hit) return hit;
      return fetch(r).then(res => {
        if (res.status === 200 && !r.headers.has('range')) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(r, copy));
        }
        return res;
      });
    })
  );
});
