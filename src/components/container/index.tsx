import React from "react";

const Container = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] min-h-screen pb-20 gap-16 sm:p-20 bg-gray-100">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start w-7xl ">
        {children}
      </main>
    </div>
  );
};

export default Container;
