import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function App() {
  const [stage, setStage] = useState(0);
  // 0: Cake
  // 1: Bouquet & Letter (Collapsed)
  // 2: Letter (Expanded)
  // 3: Finished (Heart, Hug, Support)

  // State for Heart clicks
  const [floatingTexts, setFloatingTexts] = useState([]);

  // State for Hug & Support actions
  const [showCatHug, setShowCatHug] = useState(false);
  const [showSupportLetter, setShowSupportLetter] = useState(false);
  const [currentCatHug, setCurrentCatHug] = useState("");

  const initialCatGifs = [
    "https://tenor.com/view/come-here-hugs-hugs-and-love-hug-me-cat-hug-gif-18029548.gif",
    "https://tenor.com/view/bobitos-mimis-michis-gif-943529865427663588.gif",
    "https://tenor.com/view/cat-gif-4504947027691887877.gif",
    "https://tenor.com/view/yourarchivist-black-cat-orange-cat-black-cat-and-orange-cat-cat-cuddle-gif-11630674910872813960.gif",
    "https://tenor.com/view/cat-cat-meme-cat-pet-petting-cat-meme-cat-gif-15527107817750122353.gif",
    "https://tenor.com/view/cute-cat-oh-yeah-awesome-cats-amazing-gif-1498674903592789304.gif",
    "https://tenor.com/view/black-cat-borisich-gif-8612527830358498451.gif",
    "https://tenor.com/view/cat-petting-gif-4977391961510992637.gif",
    "https://tenor.com/view/yourarchivist-cute-black-cat-orange-cat-meow-gif-12902503342321333216.gif",
    "https://tenor.com/view/scuba-cat-scuba-cat-kitten-cute-gif-6808830743234487843.gif"
  ];

  const initialCompliments = [
    "Aaye haaye teri beautifullll smile",
    "Best sense of humour I have ever seen in a girl",
    "Your heart is genuinely too good for this world",
    "You make chaos look like an art form",
    "Your eyes hold more life than most people's entire personalities",
    "You are the kind of person people feel lucky to have met",
    "Your laugh is embarrassingly contagious",
    "You are soft in all the ways that actually matter",
    "You make ordinary moments feel like they are worth remembering",
    "Your kindness isn't naive, it's brave",
    "You are funny, but not more than me",
    "Your presence is genuinely calming and I hate how much I need it",
    "You love people like it costs you nothing",
    "Your smile could end arguments",
    "You are the rare kind of pretty that also comes from inside",
    "You notice things about people that others walk right past",
    "Your energy is addictive",
    "You are gentle without being fragile",
    "Your eyes literally sparkle and it's unfair",
    "You make people feel seen just by listening",
    "You are the kind of person I would write books about...mental asylu...ahem ahem",
    "Your weirdness is your best quality, don't fix it",
    "You have the best unserious takes and somehow they always make sense",
    "You glow when you talk about things you love",
    "You are prettier when you don't realize you are",
    "Your heart is embarrassingly big",
    "You make people braver just by being around",
    "Your lips are a whole problem",
    "You are the punchline and the poem at the same time",
    "You remember small things and that says everything about you",
    "Your warmth is the first thing people notice",
    "You are deeply, genuinely good",
    "You care so loudly even when you pretend you don't",
    "Your smile is the kind that stays in your head",
    "You are chaotic but never cruel — that's rare",
    "You make love feel easy",
    "Your instincts about people are almost always right",
    "You are someone worth being nervous around",
    "You find joy in small things and it's beautiful",
    "Your eyes tell on you every time",
    "You are the most interesting person in any conversation",
    "You feel like home, somehow",
    "You are prettier every time I look at you",
    "Your softness takes courage",
    "You make silence comfortable",
    "You see beauty in things others overlook",
    "Your laughter is the best sound",
    "You are the kind of person people write songs about",
    "You love deeply and it shows",
    "The world is genuinely better because you are in it"
  ];

  const [availableGifs, setAvailableGifs] = useState(initialCatGifs);
  const [availableCompliments, setAvailableCompliments] = useState(initialCompliments);

  const handleCakeTap = () => {
    const audio = new Audio('/bgm.mp3');
    audio.loop = true;
    audio.volume = 0.5;
    audio.play().catch(e => console.log("Audio play prevented", e));

    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#ff8a65', '#f06292', '#ba68c8'] });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#ff8a65', '#f06292', '#ba68c8'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();

    setTimeout(() => setStage(1), 800);
  };

  const handleHeartClick = () => {
    let currentCompliments = availableCompliments;
    if (currentCompliments.length === 0) {
      currentCompliments = initialCompliments;
    }
    const randomIndex = Math.floor(Math.random() * currentCompliments.length);
    const randomPhrase = currentCompliments[randomIndex];
    setAvailableCompliments(currentCompliments.filter((_, i) => i !== randomIndex));
    const randomX = Math.floor(Math.random() * 80) + 10; // 10% to 90% vw
    const randomY = Math.floor(Math.random() * 80) + 10; // 10% to 90% vh
    const randomRotation = Math.floor(Math.random() * 60) - 30; // -30deg to 30deg
    const randomColor = ['#d32f2f', '#c2185b', '#7b1fa2', '#f57c00'][Math.floor(Math.random() * 4)];

    setFloatingTexts(prev => [...prev, {
      id: Date.now() + Math.random(),
      text: randomPhrase,
      x: randomX,
      y: randomY,
      rotation: randomRotation,
      color: randomColor
    }]);
  };

  return (
    <div style={{ width: '100vw', minHeight: '100vh', overflowX: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>

      {/* ---------------- STAGE 0: CAKE ---------------- */}
      <AnimatePresence>
        {stage === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut", type: "spring", bounce: 0.4 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}
            onClick={handleCakeTap}
          >
            <motion.h1 className="handwritten" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }} style={{ marginBottom: '20px' }}>
              Happy Birthday, Hricha.
            </motion.h1>

            <motion.img
              src="/cake.png" alt="Sketchy Cake" className="image-blend"
              style={{ width: '320px', maxWidth: '80vw' }}
              whileHover={{ scale: 1.05, rotate: 2 }} whileTap={{ scale: 0.95, rotate: -2 }}
            />

            <motion.p className="typewriter" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }} style={{ marginTop: '20px', color: '#999', fontSize: '0.9rem' }}>
              ( tap the cake )
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- STAGE 1: BOUQUET AND LETTER ---------------- */}
      <AnimatePresence>
        {stage === 1 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1, y: -20 }} transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: '600px', height: '100%' }}
          >
            {/* The Sketchy Bouquet Background */}
            <motion.div
              initial={{ y: 20, opacity: 0 }} animate={{ y: -60, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              style={{ position: 'absolute', top: '10%', zIndex: 1 }}
            >
              <div style={{ background: '#eadecf', borderRadius: '50%', width: 'clamp(250px, 80vw, 380px)', height: 'clamp(250px, 80vw, 380px)', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: -1, opacity: 0.5 }}></div>
              <img src="/bouquet.png" alt="Sketchy Bouquet" className="image-blend" style={{ width: 'clamp(250px, 80vw, 380px)', display: 'block' }} />
            </motion.div>

            {/* The Letter overlapping the stems */}
            <motion.div
              className="letter-card"
              initial={{ opacity: 0, y: 180, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, y: 140, scale: 1, rotate: -2 }}
              exit={{ opacity: 0, scale: 0.8, y: 180 }}
              transition={{ duration: 0.8, ease: "easeOut", type: "spring", bounce: 0.4, delay: 0.4 }}
              style={{ width: '90%', maxWidth: '500px', padding: '2rem', zIndex: 10 }}
            >
              <div className="typewriter" style={{ fontWeight: 'bold', marginBottom: '15px' }}>Dear Hricha,</div>
              <div className="typewriter" style={{ textAlign: 'justify', marginBottom: '15px', maxHeight: '300px', overflowY: 'scroll' }}>
                Happy Birthday to the most unhinged gandu I have ever had the misfortune of doting over... you make no sense, and I mean that as the highest compliment. You carry the gentlest, most absurdly pure heart underneath all that chaos, like a storm that somehow leaves flowers everywhere it goes. That smile of yours should be illegal, honestly... you just deploy it casually and people forget what they were sad about, and I forget everything entirely. Your eyes are worse... there's so much life in them that looking into them feels like being let in on a secret the universe is keeping from everyone else. You are, in the most poetic and irritating way possible, one of those rare people who makes the world feel more worth it just by being in it... and I am so glad that I have you in my life mwuaaahhhh.
              </div>
              <div className="typewriter" style={{ textAlign: 'right' }}>
                Sincerely,<br />Your favourite person
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '25px' }}>
                <button className="btn-aesthetic" onClick={() => setStage(3)}>
                  Done reading
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- STAGE 3: FINISHED (HEART & BUTTONS) ---------------- */}
      <AnimatePresence>
        {stage === 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, type: "spring", bounce: 0.3 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', zIndex: 20 }}
          >
            {/* Floating Texts spawned by Heart */}
            <AnimatePresence>
              {floatingTexts.map(ft => (
                <motion.div
                  key={ft.id} className="floating-text"
                  initial={{ opacity: 0, scale: 0, x: '-50%', y: '-50%' }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0, transition: { duration: 0.2 } }}
                  transition={{ type: "spring", bounce: 0.6 }}
                  style={{ left: `${ft.x}%`, top: `${ft.y}%`, rotate: ft.rotation, color: ft.color }}
                  onClick={() => setFloatingTexts(prev => prev.filter(item => item.id !== ft.id))}
                >
                  {ft.text}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* The Heart (Throbbing & Clickable) */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ marginBottom: '80px', cursor: 'pointer', position: 'relative', zIndex: 30 }}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.9 }}
              onClick={handleHeartClick}
            >
              {/* Throb animation using a secondary heart behind it */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(220,20,60,0.2) 0%, transparent 70%)', zIndex: -1, borderRadius: '50%' }}
              />
              <img src="/heart.png" alt="Sketchy Heart" className="image-blend" style={{ width: '250px' }} />
            </motion.div>

            {/* Buttons Layout */}
            <div style={{ display: 'flex', width: '100%', maxWidth: '700px', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', zIndex: 30 }}>

              {/* Left: Hug Button (Just the icon, NO TEXT) */}
              <motion.div initial={{ opacity: 0, x: -50, scale: 0.5, rotate: -10 }} animate={{ opacity: 1, x: 0, scale: 1, rotate: -5 }} transition={{ delay: 0.5, type: "spring", bounce: 0.5 }}>
                <button
                  className="btn-aesthetic"
                  style={{ padding: '5px', borderRadius: '50%', background: 'transparent', border: 'none', boxShadow: 'none' }}
                  onClick={() => {
                    let currentGifs = availableGifs;
                    if (currentGifs.length === 0) {
                      currentGifs = initialCatGifs;
                    }
                    const randomIndex = Math.floor(Math.random() * currentGifs.length);
                    setCurrentCatHug(currentGifs[randomIndex]);
                    setAvailableGifs(currentGifs.filter((_, i) => i !== randomIndex));
                    setShowCatHug(true);
                  }}
                >
                  <img src="/teddy.png" alt="Hug" className="image-blend" style={{ width: 'clamp(80px, 25vw, 120px)', transition: 'transform 0.2s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
                </button>
              </motion.div>

              {/* Right: Support Hotline Button */}
              <motion.div initial={{ opacity: 0, x: 50, scale: 0.5, rotate: 10 }} animate={{ opacity: 1, x: 0, scale: 1, rotate: 5 }} transition={{ delay: 0.7, type: "spring", bounce: 0.5 }}>
                <button
                  className="btn-aesthetic"
                  onClick={() => setShowSupportLetter(true)}
                  style={{ padding: 'clamp(10px, 3vw, 15px) clamp(15px, 5vw, 30px)', border: '3px solid #2A2A2A', background: '#F8F5F0', transform: 'rotate(2deg)' }}
                >
                  <div className="typewriter" style={{ fontWeight: 'bold', fontSize: 'clamp(0.9rem, 3vw, 1.2rem)' }}>Support Hotline</div>
                  <div className="handwritten" style={{ fontSize: 'clamp(1rem, 4vw, 1.5rem)', color: '#888', marginTop: '-5px' }}>just a text away...</div>
                </button>
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- BIG CAT HUG GIF (No Modals, Just covers screen) ---------------- */}
      <AnimatePresence>
        {showCatHug && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.2 }}
            style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(248, 245, 240, 0.8)', cursor: 'pointer' }}
            onClick={() => setShowCatHug(false)}
          >
            <img src={currentCatHug} alt="Cat Hug" style={{ maxWidth: '90vw', maxHeight: '90vh', borderRadius: '16px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- SUPPORT HOTLINE LETTER ---------------- */}
      <AnimatePresence>
        {showSupportLetter && (
          <motion.div
            initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }}
            style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9998, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)', cursor: 'pointer' }}
            onClick={() => setShowSupportLetter(false)}
          >
            <div className="letter-card" style={{ maxWidth: '500px', width: '90%', cursor: 'auto', transform: 'rotate(-2deg)' }} onClick={e => e.stopPropagation()}>
              <h2 className="handwritten" style={{ marginBottom: '10px' }}>I'm always here.</h2>
              <p className="typewriter" style={{ textAlign: 'justify', marginBottom: '20px' }}>
                I am always just a text or a call away, disturb me anytime you want, you have an unlimited free pass.
              </p>
              <div style={{ textAlign: 'right' }}>
                <button className="btn-aesthetic" onClick={() => setShowSupportLetter(false)}>Close</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
