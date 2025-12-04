import Image from "next/image";

type ButtonProps = {
  type: "button" | "submit" | "reset";
  title: string;
  icon?: string;
  variant: "green" | "orange" | "black";
};

const Button = ({ type, title, icon, variant }: ButtonProps) => {
  return (
    <button
      type={type}
      className={`flexCenter gap-3 rounded-full border px-5 py-3 btn-${variant}`}
    >
      {icon && <Image src={icon} alt="icon" width={20} height={20} />}
      <span className="bold-16 whitespace-nowrap">{title}</span>
    </button>
  );
};

export default Button;
