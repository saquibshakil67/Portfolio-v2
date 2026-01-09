const { useState, useEffect, useRef } = React;
const Icon = ({ name, size = 20, className, style }) => <i data-lucide={name} style={{ width: size, height: size, ...style }} className={className}></i>;

// COMPONENT: Real-time System Clock
const SystemClock = ({ theme }) => {
    const [time, setTime] = useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);
    
    const formatTime = (date) => {
        return date.toLocaleTimeString('en-GB', { hour12: false });
    };

    return (
        <div className="data-label flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full animate-pulse`} style={{ backgroundColor: theme === 'light' ? '#0f172a' : '#fff' }}></div>
            SYS_TIME: {formatTime(time)}
        </div>
    );
};

const useTypewriter = (text, speed = 50, delay = 0) => {
    const [displayText, setDisplayText] = useState('');
    useEffect(() => {
        const timeout = setTimeout(() => {
            let i = 0;
            const timer = setInterval(() => {
                if (i < text.length) { setDisplayText(prev => prev + text.charAt(i)); i++; } 
                else { clearInterval(timer); }
            }, speed);
            return () => clearInterval(timer);
        }, delay);
        return () => clearTimeout(timeout);
    }, [text, speed, delay]);
    return displayText;
};

const RevealSection = ({ children, delay = 0 }) => {
    const ref = useRef();
    const [isVisible, setVisible] = useState(false);
    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.1 });
        if (ref.current) observer.observe(ref.current);
        return () => { if (ref.current) observer.unobserve(ref.current); }
    }, []);
    return <div ref={ref} className={`reveal-on-scroll ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
};

const Portfolio = () => {
    const [theme, setTheme] = useState('dark');
    // SPELLING FIXED: IDENTITY_CONFIRMED
    const identityText = useTypewriter("IDENTITY_CONFIRMED", 100, 2500);

    useEffect(() => { 
        if (window.lucide) window.lucide.createIcons();
        document.documentElement.setAttribute('data-theme', theme);
        setTimeout(() => {
            const loader = document.getElementById('preloader');
            if(loader) { loader.style.opacity = '0'; loader.style.visibility = 'hidden'; document.body.classList.remove('no-scroll'); }
        }, 2200);

        const cursor = document.getElementById('custom-cursor');
        const moveCursor = (e) => { cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px'; };
        const addHover = () => cursor.classList.add('hovered');
        const removeHover = () => cursor.classList.remove('hovered');

        window.addEventListener('mousemove', moveCursor);
        const updateTargets = () => {
            document.querySelectorAll('a, button, .hover-target').forEach(el => {
                el.removeEventListener('mouseenter', addHover);
                el.addEventListener('mouseenter', addHover);
                el.addEventListener('mouseleave', removeHover);
            });
        };
        updateTargets();
        const observer = new MutationObserver(updateTargets);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => { window.removeEventListener('mousemove', moveCursor); observer.disconnect(); };
    }, [theme]);

    const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

    const projects = [
        { 
            id: "01", 
            title: "BOOKSTORE", 
            type: "MERN STACK", 
            desc: "A modern, feature-rich web application built with React, Node.js, and MongoDB. Seamless book browsing, secure authentication, and robust cart management.", 
            tech: "REACT / NODE.JS / MONGODB", 
            link: "https://bookbinge.vercel.app/",
            github: "https://github.com/saquibshakil67/bookStore" 
        },
        { 
            id: "02", 
            title: "ATM SIMULATION", 
            type: "JAVA CONSOLE", 
            desc: "A robust core Java simulation of an ATM system. Features secure PIN authentication, balance inquiry, cash deposits, and withdrawals with real-time transaction updates.", 
            tech: "JAVA / OOP / I/O", 
            link: "https://github.com/saquibshakil67/ATM_Simulation_System",
            github: "https://github.com/saquibshakil67/ATM_Simulation_System" 
        },
        { 
            id: "03", 
            title: "FIT FUSION", 
            type: "FITNESS PLATFORM", 
            desc: "Dynamic fitness website featuring workout plans, BMI measurement and a responsive design. Designed to inspire a healthy lifestyle.", 
            tech: "HTML / CSS / JS", 
            link: "https://fitfusiongym.vercel.app/",
            github: "https://github.com/saquibshakil67/saquibgym" 
        },
        { 
            id: "04", 
            title: "MY ONLINE MEAL", 
            type: "DELIVERY SYSTEM", 
            desc: "Interactive food delivery platform allowing users to browse menus, customize orders with a sleek design and real-time updates.", 
            tech: "HTML / CSS / JS", 
            link: "https://myonlinemeals.vercel.app/",
            github: "https://github.com/saquibshakil67/myOnlineMeal" 
        },
        { 
            id: "05", 
            title: "AAYAN IS LIVE", 
            type: "CONTENT PORTFOLIO", 
            desc: "Personal portfolio website showcasing dynamic content. Built with modern web technologies featuring sleek design and responsive layouts.", 
            tech: "HTML / CSS / JS", 
            link: "https://aayanislive.vercel.app/",
            github: "https://github.com/saquibshakil67/Youtube-Website" 
        }
    ];

    const notes = [
        { title: "JAVA NOTES", link: "https://drive.google.com/file/d/1fxySORy7_M3-SRfMQjTi8e14zlIwuPiI/view?usp=drive_link" },
        { title: "WEB DEV NOTES", link: "https://drive.google.com/file/d/14pCa0wQcLdE__3_rZq86muBIracrQHhz/view?usp=drive_link" },
        { title: "SQL NOTES", link: "https://drive.google.com/file/d/1E8qXlSzLf37Wl1cnP6vJKRWgY8zyr_PC/view?usp=drive_link" },
        { title: "DBMS NOTES", link: "https://drive.google.com/file/d/1YGw3rq7az5f-v4l7OEACa0SFHgamO-gN/view?usp=drive_link" },
        { title: "OOPS NOTES", link: "https://drive.google.com/file/d/1YEO9grj6PjoE2DEOzl4_LUXd2Ykrf_2I/view?usp=drive_link" },
        { title: "PYTHON NOTES", link: "https://drive.google.com/file/d/1MTVPajFuWuvblaLNBoq_Cr8QRzhHnVVZ/view?usp=drive_link" },
        { title: "CN NOTES", link: "https://drive.google.com/file/d/1pYjy_5yJaNvfkIq5tDAhoSDgYE4BxRXe/view?usp=drive_link" }
    ];

    const skills = [
        { cat: "LANGUAGES", items: ["Java", "C", "Python", "JavaScript", "SQL"] },
        { cat: "FRONTEND", items: ["React", "HTML", "CSS"] },
        { cat: "BACKEND", items: ["Node.js", "MongoDB", "Git"] }
    ];

    return (
        <div className="min-h-screen relative">
            
            {/* Header */}
            <header className="fixed top-0 left-0 w-full p-6 md:p-8 flex justify-between items-center z-50 pointer-events-none mix-blend-exclusion" style={{ mixBlendMode: theme === 'light' ? 'normal' : 'exclusion' }}>
                <div className="flex items-center gap-4 pointer-events-auto">
                     {/* SYSTEM CLOCK */}
                     <SystemClock theme={theme} />
                </div>
                <div className="flex items-center gap-6 pointer-events-auto">
                    <a href="https://www.google.com/maps/place/Purnia,+Bihar" target="_blank" className="data-label hidden md:block hover-target" title="View Region">REGION: IND_EAST</a>
                    <button onClick={toggleTheme} className="theme-toggle hover-target" aria-label="Toggle Theme">
                        {theme === 'dark' ? <Icon name="sun" size={18} /> : <Icon name="moon" size={18} />}
                    </button>
                </div>
            </header>

            {/* Main Content (gap 12) */}
            <main className="max-w-4xl mx-auto px-6 pt-32 pb-0 flex flex-col gap-12">
                
                {/* 1. HERO */}
                <RevealSection>
                    <section className="text-center flex flex-col items-center">
                        <div className="data-label mb-8 tracking-[0.5em] font-bold typing-cursor min-h-[1.2em]" style={{ color: 'var(--text-header)' }}>{identityText}</div>
                        
                        <h1 className="font-header text-6xl md:text-8xl lg:text-9xl font-black leading-none tracking-tighter mb-6 name-shine cursor-default select-none hover-target">SAQUIB<br/>SHAKIL</h1>

                        <h2 className="font-header text-lg md:text-2xl tracking-widest opacity-80" style={{ color: 'var(--text-muted)' }}>CYBERSECURITY & FULL STACK</h2>
                    </section>
                </RevealSection>

                {/* 2. ABOUT */}
                <RevealSection delay={200}>
                    <section>
                        <div className="divider"><div className="divider-line"></div><div className="data-label">ABOUT</div><div className="divider-line"></div></div>
                        <div className="cyber-glass p-8 md:p-12 w-full border-l-4" style={{ borderColor: 'var(--text-header)' }}>
                            <p className="leading-relaxed text-lg mb-8" style={{ color: 'var(--text-main)' }}>
                                Recent Computer Science and Engineering Graduate specializing in Cybersecurity from <span className="font-bold" style={{ color: 'var(--text-header)' }}>Haldia Institute of Technology</span>. 
                                <br/><br/>
                                I am eager to leverage my technical skills and problem-solving abilities to contribute to a forward-thinking organization. Ready to embrace challenges, I aim to utilize my expertise for mutual growth and success.
                            </p>
                            <div className="flex gap-4">
                                 <a href="https://drive.google.com/file/d/1auiaWAqEAy0q1ZtACCRXe7hpBmqPCV2O/view?usp=drivesdk" target="_blank" className="data-label border px-6 py-3 hover:bg-white hover:text-black transition-colors hover-target" style={{ borderColor: 'var(--text-muted)' }}>[ VIEW_RESUME ]</a>
                            </div>
                        </div>
                    </section>
                </RevealSection>

                {/* 3. SKILLS */}
                <RevealSection delay={300}>
                    <section>
                        <div className="divider"><div className="divider-line"></div><div className="data-label">MY_SKILLS</div><div className="divider-line"></div></div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {skills.map((skillGroup, idx) => (
                                <div key={idx} className="cyber-glass p-6 hover-target">
                                    <h3 className="data-label mb-4 border-b pb-2" style={{ color: 'var(--text-header)', borderColor: 'var(--input-border)' }}>{skillGroup.cat}</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {skillGroup.items.map((item) => (
                                            <span key={item} className="text-xs font-mono border px-3 py-1 rounded transition-colors hover:border-current cursor-default" style={{ color: 'var(--text-muted)', borderColor: 'var(--input-border)', backgroundColor: 'var(--input-bg)' }}>{item}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </RevealSection>

                {/* 4. PROJECTS */}
                <section>
                    <div className="divider"><div className="divider-line"></div><div className="data-label">PROJECT_ARCHIVE</div><div className="divider-line"></div></div>
                    <div className="flex flex-col gap-12">
                        {projects.map((proj, i) => (
                            <RevealSection key={proj.id} delay={i * 100}>
                                <div className="cyber-glass p-8 md:p-10 group block w-full hover-target relative">
                                    <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-6">
                                        <div>
                                            <div className="data-label mb-2">INDEX_{proj.id}</div>
                                            <h3 className="font-header text-3xl md:text-4xl font-bold group-hover:translate-x-2 transition-transform glitch-target" style={{ color: 'var(--text-header)' }}>{proj.title}</h3>
                                        </div>
                                        <div className="data-label border px-3 py-1 rounded-full" style={{ borderColor: 'var(--text-muted)' }}>{proj.type}</div>
                                    </div>
                                    <p className="text-lg mb-8 max-w-2xl leading-relaxed opacity-90" style={{ color: 'var(--text-main)' }}>{proj.desc}</p>
                                    
                                    <div className="flex justify-between items-end border-t pt-6" style={{ borderColor: 'var(--input-border)' }}>
                                        <span className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>{proj.tech}</span>
                                        
                                        <div className="flex gap-4">
                                            <a href={proj.github} target="_blank" className="hover:text-white transition-transform hover:-translate-y-1" title="View Source Code">
                                                <Icon name="github" size={24} style={{ color: 'var(--text-header)' }} />
                                            </a>
                                            <a href={proj.link} target="_blank" className="hover:text-white transition-transform hover:-translate-y-1" title="View Live Site">
                                                <Icon name="external-link" size={24} style={{ color: 'var(--text-header)' }} />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </RevealSection>
                        ))}
                    </div>
                </section>

                {/* 5. NOTES SECTION */}
                <RevealSection delay={400}>
                    <section>
                        <div className="divider"><div className="divider-line"></div><div className="data-label">KNOWLEDGE_BASE</div><div className="divider-line"></div></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {notes.map((note, idx) => (
                                <a href={note.link} target="_blank" key={idx} className="cyber-glass p-6 hover-target flex items-center justify-between group">
                                    <div className="flex items-center gap-4">
                                        <Icon name="file-text" size={20} style={{ color: 'var(--text-header)' }} />
                                        <span className="font-mono text-sm tracking-wider" style={{ color: 'var(--text-main)' }}>{note.title}</span>
                                    </div>
                                    <Icon name="arrow-right" size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" style={{ color: 'var(--text-muted)' }} />
                                </a>
                            ))}
                        </div>
                    </section>
                </RevealSection>

                {/* 6. CONTACT */}
                <RevealSection delay={200}>
                    <section className="flex flex-col gap-10"> <div>
                            <div className="divider"><div className="divider-line"></div><div className="data-label">INITIATE_CONTACT</div><div className="divider-line"></div></div>
                            <div className="cyber-glass p-8 md:p-12 hover-target">
                                <p className="text-center mb-8 max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>Fill out the form below to establish a secure connection.</p>
                                
                                <form className="max-w-lg mx-auto flex flex-col gap-5" action="https://api.web3forms.com/submit" method="POST">
                                    <input type="hidden" name="access_key" value="9a9750c1-2ab8-4ec2-a945-71cb66f03e5e" />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div><label className="data-label block mb-2 text-xs">NAME</label><input type="text" name="name" className="cyber-input hover-target" required /></div>
                                        <div><label className="data-label block mb-2 text-xs">PHONE</label><input type="tel" name="phone" className="cyber-input hover-target" /></div>
                                    </div>
                                    <div><label className="data-label block mb-2 text-xs">EMAIL</label><input type="email" name="email" className="cyber-input hover-target" required /></div>
                                    <div><label className="data-label block mb-2 text-xs">MESSAGE</label><textarea name="message" rows="4" className="cyber-input hover-target" required></textarea></div>
                                    
                                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-4">
                                        <button type="submit" className="font-header font-bold text-sm tracking-widest py-4 px-8 transition-colors uppercase w-full md:w-auto hover:opacity-80 hover-target" style={{ backgroundColor: 'var(--text-header)', color: 'var(--bg-color)' }}>TRANSMIT_MESSAGE</button>
                                        
                                        <div className="flex gap-4">
                                            <a href="https://github.com/saquibshakil67" target="_blank" className="social-btn hover-target" title="GitHub"><Icon name="github" size={20}/></a>
                                            <a href="https://www.linkedin.com/in/saquib-shakil/" target="_blank" className="social-btn hover-target" title="LinkedIn"><Icon name="linkedin" size={20}/></a>
                                        </div>
                                    </div>
                                </form>

                                <div className="mt-16 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-6" style={{ borderColor: 'var(--input-border)' }}>
                                    <div className="text-left"><div className="data-label mb-1" style={{ color: 'var(--text-header)' }}>LOCATION</div><div className="text-sm" style={{ color: 'var(--text-muted)' }}>Purnia, Bihar, India - 854301</div></div>
                                    <div className="text-left md:text-right"><div className="data-label mb-1" style={{ color: 'var(--text-header)' }}>DIRECT_LINK</div><a href="mailto:shakilsaquib67@gmail.com" className="text-sm hover:underline transition-colors hover-target" style={{ color: 'var(--text-muted)' }}>shakilsaquib67@gmail.com</a></div>
                                </div>
                            </div>
                        </div>

                        {/* FOOTER */}
                        <footer className="text-center pb-6">
                             <span className="data-label text-xs font-bold border-b pb-1" style={{ letterSpacing: '0.2em', color: 'var(--text-header)', borderColor: 'var(--text-header)' }}>© 2024 SAQUIB SHAKIL</span>
                        </footer>
                    </section>
                </RevealSection>

            </main>
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Portfolio />);