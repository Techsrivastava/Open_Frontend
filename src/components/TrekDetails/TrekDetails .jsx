import Calendar from "./Calendar";

const availableDates = [5, 10, 15, 20, 25, 28]; // Available dates for February 2025

const TrekDetails = () => {
  return (
    <div className="flex flex-col  md:flex-row justify-between max-w-6xl mx-auto p-4 gap-4">
      <Calendar availableDates={availableDates} />
    </div>
  );
};

export default TrekDetails;
