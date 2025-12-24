const Footer = () => {
  return (
    <footer className="relative">
      {/* Top gradient line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

      {/* Footer content */}
      <div className="bg-gradient-to-b from-gray-950 to-black py-10 text-center">
        <p className="text-sm text-gray-400">
          Made with <span className="text-purple-500">💜</span> by{" "}
          <span className="text-blue-400 font-medium">Hardik Bandekar</span>
        </p>

        <p className="mt-2 text-xs text-gray-500">
          © 2025 All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
