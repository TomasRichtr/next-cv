import {
  NAME,
} from "@/constants";

interface HomeContentProps {
  roleText: string;
  statusText: string;
}

const HomeContent = ({
  roleText,
  statusText,
}: HomeContentProps) => {
  return (
    <div
      className="text-center h-[50vh] absolute bottom-0 flex flex-col justify-center items-center"
    >
      <h1>
        <span
          className="block"
        >
          {NAME}
        </span>
        <span
          className="block text-4xl"
        >
          {roleText}
        </span>
      </h1>
      <p
        className="text-secondary mt-2"
      >
        {statusText}
      </p>
    </div>
  );
};

export default HomeContent;
