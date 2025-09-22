import iconInstagram from '../assets/icon/instagram.svg';
import iconGithub from '../assets/icon/github.svg';
import iconFacebook from '../assets/icon/facebook.svg';

function RedesSociales() {
  return (
    <div className="flex justify-center gap-6 py-4 items-center">
      <span className="bg-orange-500 w-full h-4 rounded-tr-full rounded-br-full "></span>
      <a href="https://www.facebook.com/slpl46" target="_blank" rel="noopener noreferrer">
        <img src={iconFacebook} alt="Facebook" className="w-10 h-10 hover:rotate-360 transition duration-300 ease-in-out" />
      </a>
      <a href="https://github.com/P4rilliS" target="_blank" rel="noopener noreferrer">
        <img src={iconGithub} alt="Github" className="w-10 h-10 hover:rotate-360 transition duration-300 ease-in-out" />
      </a>
      <a href="https://www.instagram.com/slpl46/" target="_blank" rel="noopener noreferrer">
        <img src={iconInstagram} alt="Instagram" className="w-10 h-10 hover:rotate-360 transition duration-300 ease-in-out" />
      </a>
      <span className="bg-orange-500 w-full h-4 rounded-tl-full rounded-bl-full animacion-span"></span>
    </div>
  );
}

export { RedesSociales };
