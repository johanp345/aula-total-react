export interface CardImageLeftProps {
  image?: string;
  children?: React.ReactNode;
}

const CardImageLeft = ({ image="", children }: CardImageLeftProps) => {
  return (
    <div className="flex w-full overflow-hidden bg-white rounded-lg shadow-lg dark:bg-gray-800">
      <div
        className="w-1/3 bg-cover"
        style={{
          backgroundImage: `url('${image}')`,
        }}
      ></div>

      <div className="w-2/3 p-4 md:p-4">{children}</div>
    </div>
  );
};

export default CardImageLeft;
