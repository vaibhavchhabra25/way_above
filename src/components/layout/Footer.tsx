export default function Footer() {
  return (
    <footer className="border-t border-[#E7E5E4] bg-[#FAFAF9]">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-sm text-[#78716C]">
          &copy; {new Date().getFullYear()} Vaibhav Chhabra
        </p>
        <p className="text-sm text-[#78716C]">
          Built with curiosity, coffee, and a bit of code.
        </p>
      </div>
    </footer>
  );
}
