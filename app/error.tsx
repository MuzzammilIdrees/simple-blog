"use client"; 

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="p-20 text-center">
      <div className="border-4 border-red-500 p-10 bg-red-100 inline-block">
        <h2 className="text-4xl font-bold mb-6">Oh no! The API crashed!</h2>
        <button 
          onClick={() => reset()} 
          className="border-4 border-black bg-white p-4 font-bold text-xl"
        >
          Click to Try Again
        </button>
      </div>
    </div>
  );
}