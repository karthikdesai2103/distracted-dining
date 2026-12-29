// The only file that talks to the database. With no Firebase project set, it keeps
// practice answers in this browser instead, so every page can still be tried out.
(function () {
  const cfg = window.FIREBASE_CONFIG || {};
  const practice = !cfg.projectId;
  const memory = {};
  const local = {
    get(k, d) { try { const v = localStorage.getItem('dd-' + k); return v === null ? (k in memory ? memory[k] : d) : JSON.parse(v); } catch (e) { return k in memory ? memory[k] : d; } },
    set(k, v) { memory[k] = v; try { localStorage.setItem('dd-' + k, JSON.stringify(v)); } catch (e) { /* storage is off: keep it for this visit */ } }
  };

  const practiceStore = {
    async isOpen() { return local.get('open', true); },
    async submit(answers) { local.set('responses', local.get('responses', []).concat(Object.assign({ submitted: new Date().toISOString() }, answers))); },
    async summary() { return local.get('summary', null); },
    onUser(cb) { cb({ name: 'Practice researcher', allowed: true }); },
    async signIn() {}, async signOut() {},
    async responses() { return local.get('responses', []); },
    async publish(s) { local.set('summary', Object.assign({ updated: new Date().toISOString() }, s)); },
    async setOpen(v) { local.set('open', v); },
    async addMadeUp() { local.set('responses', local.get('responses', []).filter(r => !r.practice).concat(window.SUMMARY.madeUp(200))); },
    async clear() { local.set('responses', []); local.set('summary', null); }
  };

  let started;
  const start = () => started || (started = (async () => {
    const [app, fs] = await Promise.all([import('../vendor/firebase-app.js'), import('../vendor/firebase-firestore-lite.js')]);
    const a = app.initializeApp({ apiKey: cfg.apiKey, authDomain: cfg.authDomain, projectId: cfg.projectId, appId: cfg.appId });
    if (cfg.appCheckKey) {
      const ac = await import('../vendor/firebase-app-check.js');
      ac.initializeAppCheck(a, { provider: new ac.ReCaptchaEnterpriseProvider(cfg.appCheckKey), isTokenAutoRefreshEnabled: true });
    }
    const db = fs.getFirestore(a);
    if (cfg.emulators) fs.connectFirestoreEmulator(db, '127.0.0.1', cfg.emulators.firestore);
    return { a, fs, db };
  })().catch(e => { started = null; throw e; }));
  let authed;
  const startAuth = () => authed || (authed = (async () => {
    const { a } = await start();
    const m = await import('../vendor/firebase-auth.js');
    const auth = m.getAuth(a);
    if (cfg.emulators) m.connectAuthEmulator(auth, 'http://127.0.0.1:' + cfg.emulators.auth, { disableWarnings: true });
    return { m, auth };
  })().catch(e => { authed = null; throw e; }));

  const liveStore = {
    async isOpen() { const { fs, db } = await start(); const d = await fs.getDoc(fs.doc(db, 'public/status')); return d.exists() && d.data().open === true; },
    async submit(answers) { const { fs, db } = await start(); await fs.addDoc(fs.collection(db, 'responses'), Object.assign({}, answers, { submittedAt: fs.serverTimestamp() })); },
    async summary() { const { fs, db } = await start(); const d = await fs.getDoc(fs.doc(db, 'public/summary')); if (!d.exists()) return null; const s = d.data(); return Object.assign({}, s, { updated: s.updatedAt.toDate().toISOString() }); },
    async onUser(cb) {
      const { fs, db } = await start(), { m, auth } = await startAuth();
      m.onAuthStateChanged(auth, async u => {
        if (!u) return cb(null);
        let allowed = false;
        try { allowed = (await fs.getDoc(fs.doc(db, 'researchers', u.email))).exists(); } catch (e) { /* not on the list */ }
        cb({ name: u.email, allowed });
      });
    },
    async signIn() {
      const { m, auth } = await startAuth();
      if (cfg.emulators) return m.signInWithCredential(auth, m.GoogleAuthProvider.credential(cfg.emulators.token));
      return m.signInWithPopup(auth, new m.GoogleAuthProvider());
    },
    async signOut() { const { m, auth } = await startAuth(); return m.signOut(auth); },
    async responses() {
      const { fs, db } = await start();
      const snap = await fs.getDocs(fs.query(fs.collection(db, 'responses'), fs.orderBy('submittedAt')));
      return snap.docs.map(d => { const r = d.data(); return Object.assign({}, r, { submitted: r.submittedAt.toDate().toISOString() }); });
    },
    async publish(s) { const { fs, db } = await start(); await fs.setDoc(fs.doc(db, 'public/summary'), Object.assign({}, s, { updatedAt: fs.serverTimestamp() })); },
    async setOpen(v) { const { fs, db } = await start(); await fs.setDoc(fs.doc(db, 'public/status'), { open: v }); }
  };

  window.Store = Object.assign(practice ? practiceStore : liveStore, { practice, local });
})();
