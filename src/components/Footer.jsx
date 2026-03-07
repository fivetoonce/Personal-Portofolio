const Footer = () => {
    return (
        <div>
            <div className="footer mt-32 py-4 flex md:flex-row flex-col gap-6 md:gap-0 justify-between items-center">
                <h1 className="text-2xl font-bold">aurayaarie</h1>
                <div className="flex gap-7">
                    <a href="#">Home</a>
                    <a href="#">About</a>
                    <a href="#">Projects</a>
                </div>
                <div className="flex items-center gap-3">
                    <a href="#">
                        <i className="ri-github-fill ri-2x"></i>
                    </a>
                    <a href="#">
                        <i className="ri-linkedin-fill ri-2x"></i>
                    </a>
                    <a href="#">
                        <i className="ri-instagram-fill ri-2x"></i>
                    </a>
                </div>
            </div>
            <div className="text-center bg-violet-500 p-2">
                <p>© 2026 aurayaarie. All rights reserved.</p>
            </div>
        </div>
    )
}

export default Footer