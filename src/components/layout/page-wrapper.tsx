import {
  ReactNode,
} from "react";

interface PageWrapperProps {
  children: ReactNode;
  title?: string;
  description?: string;
  className?: string;
  as?: "h1" | "h2";
}
const PageWrapper = ({
  children,
  title,
  description,
  className = "",
  as: Heading = "h1",
}: PageWrapperProps) => {
  return (
    <>
      <div
        className={`min-h-screen w-screen mx-auto items-center justify-start flex flex-col ${className}`}
      >
        <div
          className="px-4 md:px-6 pb-4 md:pb-6 h-full w-full flex flex-col items-center max-w-6xl mx-auto"
        >
          {(title || description) && (
            <div
              className="w-full mb-10 text-center"
            >
              {title && (
              <Heading
                className="inline-block page-title text-primary"
              >
                {title}
              </Heading>
              )}
              {description && (
              <p
                className="text-secondary mt-2"
              >
                {description}
              </p>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </>
  );
};

export default PageWrapper;
