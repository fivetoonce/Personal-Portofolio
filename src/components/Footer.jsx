const Footer = () => {
    return (
        <div>
            <div className="footer mt-32 py-4 flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center">
                <h1 className="text-2xl font-bold">aurayaarie</h1>
                <div className="flex gap-7">
                    <a href="#hero">Home</a>
                    <a href="#about">About</a>
                    <a href="#projects">Projects</a>
                </div>
                <div className="flex items-center gap-3">
                    <a href="auraaa.yasminn@gmail.com">
                        <i className="ri-mail-fill ri-2x"></i>
                    </a>
                    <a href="https://wa.me/085157864447">
                        <i className="ri-whatsapp-fill ri-2x"></i>
                    </a>
                    <a href="https://github.com/fivetoonce">
                        <i className="ri-github-fill ri-2x"></i>
                    </a>
                    <a href="https://www.linkedin.com/in/aura-yasmin-ariyanto/">
                        <i className="ri-linkedin-fill ri-2x"></i>
                    </a>
                </div>
            </div>
            <div className="text-center bg-primary p-2">
                <p>© 2026 aurayaarie. All rights reserved.</p>
            </div>
        </div>
    )
}

export default Footer