import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="main-footer" className="bg-black border-t border-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <img 
            src="https://raw.githubusercontent.com/fabiodez/imagens-ia/a304b4c017cd099810c500cdf4dd6c010045e9c5/logooficial2.png" 
            alt="Melo Alves Digital"
            className="h-10 w-auto object-contain"
          />
        </div>
        
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} Melo Alves Digital. Todos os direitos reservados.
        </p>

        <div className="flex gap-6">
          <a href="#" className="text-gray-500 hover:text-gold-500 transition-colors text-sm">Privacidade</a>
          <a href="#" className="text-gray-500 hover:text-gold-500 transition-colors text-sm">Termos</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;