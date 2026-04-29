function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gray-800 shadow-lg">
      <h1 className="text-2xl font-bold text-red-500">MyPortfolio</h1>
      <ul className="flex gap-6">
        <li><a href="#home" className="hover:text-red-500">Home</a></li>
        <li><a href="#about" className="hover:text-red-500">About</a></li>
        <li><a href="#projects" className="hover:text-red-500">Projects</a></li>
        <li><a href="#contact" className="hover:text-red-500">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
