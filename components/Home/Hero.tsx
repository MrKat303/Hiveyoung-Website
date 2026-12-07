"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import TextType from './TextType';
import "./Hero.css";

export default function Hero() {
    return (
        <section className="hero" onContextMenu={(e) => e.preventDefault()}>
            <div className="hero__section">
                <div className="hero__container">

                    <div className="hero__left">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.75, ease: [0.5, 0, 0, 1], delay: 0.05 }}
                            className="hero__title"
                        >
                            <span className="sr-only">Únete a la comunidad que crea el cambio.</span>
                            <span aria-hidden="true">
                                <TextType
                                    text="Únete a la<br/><span class='hero__accent'>comunidad</span> que<br/>crea el cambio."
                                    typingSpeed={55}
                                    showCursor={true}
                                    cursorCharacter="|"
                                />
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.75, ease: [0.5, 0, 0, 1], delay: 0.3 }}
                            className="hero__subtitle"
                        >
                            Potencia tus habilidades, conecta, colabora con más jóvenes y lidera el
                            cambio en tu comunidad.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.75, ease: [0.5, 0, 0, 1], delay: 0.55 }}
                            className="hero__cta"
                        >
                            <Link
                                className="hero__btn"
                                href="/unete"
                            >
                                Únete
                            </Link>

                            <a
                                className="hero__btn hero__btn--secondary"
                                href="https://app.hiveyoung.org"
                            >
                                Ingresar
                                <span className="hero__btn-icon">
                                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M10 17L15 12L10 7V17Z" fill="white" />
                                    </svg>
                                </span>
                            </a>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, ease: [0.5, 0, 0, 1], delay: 0.3 }}
                        className="hero__right"
                    >
                        <Image
                            src="/images/home/hero.svg"
                            alt=""
                            width={600}
                            height={600}
                            className="hero__icons no-interaction"
                            draggable={false}
                            priority
                            aria-hidden="true"
                        />
                    </motion.div>

                </div>
            </div>

            <div className="hero__bottomOuter" aria-hidden="true">
                <div className="hero__bottomContainer">
                    <Image
                        src="/images/home/bottom.svg"
                        alt=""
                        width={1920}
                        height={200}
                        className="hero__bottom no-interaction"
                        draggable={false}
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
