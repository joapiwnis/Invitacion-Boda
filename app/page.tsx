'use client'

import { Familjen_Grotesk, Tenor_Sans } from 'next/font/google';
import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';

export default function WeddingInvitation() {
  const [entered, setEntered] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const galleryImages = [
    '/IMG_20250419_174959359_PORTRAIT (1).jpg',
    '/IMG-20250913-WA0035.jpg',
    '/IMG_20250419_180010779_PORTRAIT.jpg',
  ];

  const [musicPlaying, setMusicPlaying] = useState(true);
  
  useEffect(() => {
    const targetDate = new Date('2026-09-26T15:00:00');

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (entered) {
      const audio = document.getElementById('bgMusic') as HTMLAudioElement | null;

      if (audio) {
        audio.play().then(() => {
          setMusicPlaying(true);
        }).catch(() => {});
      }
    }
  }, [entered]);

  const handleEnter = () => {
    setEntered(true);
  };

  const toggleMusic = () => {
  const audio = document.getElementById("bgMusic") as HTMLAudioElement | null;

  if (!audio) return;

  if (audio.paused) {
    audio.play();
    setMusicPlaying(true);
  } else {
    audio.pause();
    setMusicPlaying(false);
  }
};
  
const [guestName, setGuestName] = useState('');
const [sending, setSending] = useState(false);
const [sent, setSent] = useState(false);

const FORM_EMAIL = 'joapiwnis@gmail.com';

const handleRSVP = async (response: string) => {

  const nombre = prompt('Ingresá tu nombre y apellido');

  if (!nombre) return;

  try {

    setSending(true);

    await emailjs.send(
      'service_t6weuub',
      'template_zdl4qs5',
      {
        guest_name: nombre,
        response: response,
      },
      'rmZUsfnTDBi5sDuTl'
    );

    setSent(true);

    alert('¡Confirmación enviada!');

  } catch (error) {

    alert('Error enviando confirmación');

  } finally {

    setSending(false);

  }
};

  if (!entered) {
    return (
      <div className="fixed inset-0 bg-[#7d3537] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/IMG_20250419_180625406_PORTRAIT (1).jpg"
            alt="Background"
            className="w-full h-full object-cover blur-sm scale-110"
          />
        </div>

        <div className="relative z-10 text-center text-[#f3eee3] px-40">
          <p className="uppercase tracking-[0.5em] text-sm mb-10 opacity-80">
            26 · 09 · 26
          </p>

          <h1 className="text-6xl md:text-8xl italic font-light leading-tight mb-10">
          <p style={{ fontFamily: 'Sloop Script' }}>  
            Joaquín
            <br />
            <span className="text-4xl not-italic">&</span>
            <br />
            Jazmín
          </p>
          </h1>

          <div className="flex flex-col items-center">
            <button
              onClick={handleEnter}
              className="w-20 h-20 rounded-full border border-white/70 bg-white/10 backdrop-blur-sm flex items-center justify-center text-3xl hover:scale-110 transition-all duration-300"
              aria-label="Entrar"
            >
              ▶
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f3eee3] text-[#1d1715] overflow-x-hidden min-h-screen relative">
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-0 bg-[radial-gradient(circle_at_center,_#7d3537_1px,_transparent_1px)] bg-[length:24px_24px]"></div>
      {/* HERO */}
      <section className="grid md:grid-cols-2 min-h-screen bg-[#efe9dc]">
        <div className="h-[70vh] md:h-screen overflow-hidden relative">
          <img
            src="/IMG_20250419_180625406_PORTRAIT (1).jpg"
            alt="Portada boda"
            className="w-full h-full object-cover scale-105"
          />
        </div>

        <div className="flex flex-col justify-center items-center text-center px-10 py-20 bg-[#efe9dc] border-l border-[#d8cfbf]">
          <div className="mb-12 flex justify-center">
            <svg width="320" height="90" viewBox="0 0 320 90" className="overflow-visible">
              <path
                id="arc"
                d="M 30 70 Q 160 0 290 70"
                fill="transparent"
              />

              <text
                fill="#1d1715"
                fontSize="18"
                letterSpacing="8"
                style={{ fontFamily: 'Tenor Sans, serif' }}
              >
                <textPath href="#arc" startOffset="50%" textAnchor="middle">
                  NOS CASAMOS
                </textPath>
              </text>
            </svg>
          </div>

          <div 
            className="text-7xl md:text-8xl leading-tight italic mb-8 font-light tracking-wide"
            style={{ fontFamily: 'Sloop Script' }}
          >
           Joaquín
          <br />
          <span className="text-4xl not-italic">&</span>
          <br />
          Jazmín
          </div>

          <div 
          className="tracking-[0.2em] text-2xl"
          style={{fontFamily: 'Tenor Sans, serif'}}>
            26.09.26
          </div>

          <img
          src="/Captura_de_pantalla_2026-05-24_143653-removebg-preview.png"
          alt="Anillos Decorativos"
          className="relative translate-x-[0%] translate-y-[-230%] w-50 opacity-30 pointer-events-none rotate-[0deg]"
          />

          <audio id="bgMusic" loop playsInline>
            <source
              src="/White Tiger (Wedding Version) - Our Last Night (Official Video).mp3"
              type="audio/mp3"
            />
          </audio>
          {entered && (
            <button
              onClick={toggleMusic}
              className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-[#7d3537]/90 text-white shadow-lg hover:scale-110 transition-all duration-300"
              aria-label="Controlar música"
            >
              {musicPlaying ? "🔊" : "🔇"}
            </button>
          )}
        </div>
      </section>

      {/* FRASE */}
      <section className="bg-[#7d3537] text-[#f3eee3] py-28 px-8 text-center relative overflow-hidden">
        {/* FLORES DECORATIVAS - REEMPLAZAR PNGS */}
        <img
          src="/pngtree-one-line-flower-drawing-png-image_11660457.png"
          alt="Flor decorativa"
          className="absolute translate-x-[160%] translate-y-[50%] w-40 opacity-30 pointer-events-none scale-y-[-1] scale-x-[-1]  rotate-[-140deg]"
        />

        <img
          src="/pngtree-one-line-flower-drawing-png-image_11660457.png"
          alt="Flor decorativa"
          className="absolute translate-x-[-45%] translate-y-[-85%] w-40 opacity-30 pointer-events-none scale-x-[-1] rotate-[40deg]"
        />

        <img
          src="WhatsApp_Image_2026-05-23_at_16.04.06-removebg-preview.png"
          alt="Flor decorativa"
          className="absolute translate-x-[-45%] translate-y-[50%] w-40 opacity-30 pointer-events-none scale-x-[-1] rotate-[-40deg]"
        />

        <img
          src="WhatsApp_Image_2026-05-23_at_16.04.06-removebg-preview.png"
          alt="Flor decorativa"
          className="absolute translate-x-[160%] translate-y-[-95%] w-40 opacity-30 pointer-events-none scale-y-[-1] rotate-[-40deg]"
        />

        <div className="max-w-4xl mx-auto">
          <div 
          className="tracking-[0.25em] uppercase leading-[2.3] text-sm md:text-base"
          style={{fontFamily: 'Sloop Script'}}>
            Ha llegado el gran día, aquel que tanto soñamos y
            queremos compartirlo con ustedes.
          </div>
        </div>
      </section>

      {/* UBICACION */}
      <section className="py-24 px-8 bg-[#f8f7f4] text-center relative overflow-hidden">
        {/* FLORES DECORATIVAS - UBICACION */}

        <img
          src="/Captura_de_pantalla_2026-05-24_143624-removebg-preview.png"
          alt="Locacion"
          className="relative translate-x-[30%] translate-y-[0%] w-60 opacity-20 pointer-events-none"
        />

        <div className="max-w-xl mx-auto">
          <p className="text-3xl italic mb-4">Quinta Las Elenas</p>

          <p className="text-2xl mb-10">161 e/ 40 y 41</p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Las+Elenas+161+e%2F+40+y+41+La+Plata"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border-2 border-pink-300 rounded-full px-8 py-2 text-3xl hover:scale-105 transition-transform duration-300"
          >
          Ubicación 📌
          </a>
        </div>
      </section>

      {/* COUNTDOWN */}
      <section className="bg-[#efe9dc] py-24 px-8 text-center relative overflow-hidden">
        {/* FLORES DECORATIVAS - COUNTDOWN */}

        <div className="max-w-5xl mx-auto relative z-10">
          <p className="uppercase tracking-[0.3em] text-sm mb-8 opacity-60">
            Falta muy poco
          </p>

          <h2 className="text-5xl md:text-6xl italic mb-16">
            Para nuestro gran día
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              [timeLeft.days, 'Días'],
              [timeLeft.hours, 'Horas'],
              [timeLeft.minutes, 'Minutos'],
              [timeLeft.seconds, 'Segundos'],
            ].map(([value, label]) => (
              <div
                key={label}
                className="bg-white/70 backdrop-blur-sm rounded-[2rem] p-10 shadow-xl border border-[#e4d8c7]"
              >
                <div className="text-5xl md:text-6xl font-light mb-4 italic">
                  {String(value).padStart(2, '0')}
                </div>

                <div className="uppercase tracking-[0.25em] text-xs opacity-60">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALERIA */}
      <section className="bg-[#7d3537] py-20 px-6 relative overflow-hidden">
        {/* FLORES DECORATIVAS - GALERIA */}

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {galleryImages.map((img, index) => {
            return (
              <div
                key={index}
                className="overflow-hidden shadow-2xl bg-white p-2"
              >
                <img
                  src={img}
                  alt={`Galería ${index + 1}`}
                  className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* CRONOGRAMA */}
      <section className="bg-[#f8f7f4] py-24 px-8 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <p className="tracking-[0.3em] uppercase text-xs mb-10 leading-8">
            Para que te hagas una idea de cómo será el gran día
          </p>

          <div className="space-y-5 text-lg tracking-[0.2em] uppercase">
            <p>15:00 Recepción</p>
            <p>16:00 Ceremonia</p>
            <p>17:30 Celebración</p>
            <p>22:00 Fin ♡</p>
          </div>

          <p className="tracking-[0.3em] uppercase text-xs mb-10 leading-8 mt-10 opacity-60">
            (Pedimos por favor que en la ceremonia no se usen celulares para sacar fotos o grabar videos, queremos que disfruten el momento con nosotros).
          </p>

          <div className="w-52 h-[1px] bg-black mx-auto my-12"></div>

          <div 
          className="text-4xl md:text-5xl uppercase mb-6 font-light tracking-wide"
          style={{fontFamily: 'Tenor_Sans'}}>
            Dress Code: Elegante
          </div>

          <img
          src="/Captura_de_pantalla_2026-05-24_143536-removebg-preview.png"
          alt="Dress Code"
          className="absolute translate-x-[40%] translate-y-[-13%] w-50 opacity-30 pointer-events-none rotate-[0deg]"
          />

          <img
          src="/Captura_de_pantalla_2026-05-24_143605-removebg-preview.png"
          alt="Dress Code"
          className="relative top-35 left-340 w-40 opacity-50 pointer-events-none rotate-[-5deg]"
          />

          <div 
          className="max-w-2xl mx-auto leading-10 text-xl opacity-80"
          style={{fontFamily: 'Sloop Script'}}>
            Queremos verlos a todos más lindos que nunca. Solo les pedimos un
            favor: dejen los looks blancos y bordo. ¡El resto de los colores
            los esperan!
          </div>
        </div>
      </section>

      {/* REGALO */}
      <section className="bg-[#efe9dc] py-28 px-8 text-center relative overflow-hidden">
        {/* FLORES DECORATIVAS - REGALO */}
        <img
          src="Captura_de_pantalla_2026-05-24_143434-removebg-preview.png"
          alt="Regalo"
          className="absolute top-25 left-60 w-64 opacity-10 pointer-events-none rotate-[-15deg]"
        />

        <img
          src="/Captura_de_pantalla_2026-05-24_143434-removebg-preview.png"
          alt="Regalo"
          className="absolute top-25 right-60 w-64 opacity-10 pointer-events-none rotate-[15deg]"
        />

        <div className="max-w-3xl mx-auto leading-10 tracking-[0.18em] uppercase text-sm md:text-base">
          <p>
            Su presencia es el regalo más valioso y agradecemos su compañía en
            este día especial para nosotros.
          </p>

          <p className="mt-10">
            Si desean bendecirnos agradecemos mucho que sea a la cuenta
          </p>

          <div className="mt-8 space-y-2 text-lg tracking-[0.12em]">
            <p>Alias: Joa.Piw.S</p>
            <p>Piwnicki Joaquín Ricardo</p>
            <p>CUIL: 20420951575</p>
          </div>
        </div>
      </section>

      {/* RSVP */}
      <section className="bg-[#7d3537] text-[#f3eee3] py-32 px-8 text-center min-h-[60vh] flex items-center justify-center relative overflow-hidden">
        {/* FLORES DECORATIVAS - RSVP */}
        
        <div>
          <h2 className="text-6xl mb-16 uppercase font-light">
            Confirmar Asistencia
          </h2>

          <p className="tracking-[0.2em] uppercase leading-10 text-lg max-w-2xl mx-auto mb-16">
            Por razones de organización, les pedimos confirmar su presencia
            hasta el 25 de Agosto.
          </p>

<div className="flex flex-col md:flex-row gap-8 justify-center items-center">

  <button
    onClick={() => handleRSVP('ASISTE')}
    disabled={sending}
    className="border border-[#f3eee3] px-12 py-5 rounded-full text-2xl tracking-[0.15em] uppercase hover:bg-[#f3eee3] hover:text-[#7d3537] transition-all duration-300 hover:scale-105"
  >
    {sending ? 'Enviando...' : 'Asisto'}
  </button>

  <button
    onClick={() => handleRSVP('NO ASISTE')}
    disabled={sending}
    className="border border-[#f3eee3] px-12 py-5 rounded-full text-2xl tracking-[0.15em] uppercase hover:bg-[#f3eee3] hover:text-[#7d3537] transition-all duration-300 hover:scale-105"
  >
    {sending ? 'Enviando...' : 'No Asisto'}
  </button>

</div>

{sent ? (
  <p className="mt-10 text-lg tracking-[0.12em] uppercase opacity-80">
    ¡Gracias por confirmar!
  </p>
) : (
  <p className="mt-10 opacity-60 text-sm tracking-[0.15em] uppercase">
    La confirmación llegará automáticamente
  </p>
)}
        </div>
      </section>
    </div>
  );
}
