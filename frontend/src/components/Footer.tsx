export default function Footer() {
  return (
    <footer className="bg-black text-white text-center p-6">
      © {new Date().getFullYear()} MyWebsite. All rights reserved.
    </footer>
  );
}