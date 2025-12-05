const Navbar = () => {
  return (
    <nav className="p-4 flex justify-end bg-gray-800 text-white fixed w-full z-10 h-16">
      <div className="space-x-4">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
