import iconInstagram from '../assets/icon/instagram.svg';
import iconGithub from '../assets/icon/github.svg';
import iconFacebook from '../assets/icon/facebook.svg';

function RedesSociales() {
  return (
    <div className="flex justify-center gap-6 py-4 items-center">
      <span className="bg-orange-500 w-full h-4 rounded-tr-full rounded-br-full "></span>
      <img src={iconFacebook} alt="Facebook" className="w-8 h-8 hover:rotate-360 transition duration-300 ease-in-out" />
      <img src={iconGithub} alt="Github" className="w-8 h-8 hover:rotate-360 transition duration-300 ease-in-out" />
      <img src={iconInstagram} alt="Instagram" className="w-8 h-8 hover:rotate-360 transition duration-300 ease-in-out" />
      <span className="bg-orange-500 w-full h-4 rounded-tl-full rounded-bl-full animacion-span"></span>
    </div>
  );
}

export { RedesSociales };
