const Footer = ({ owner }) => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} {owner}. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
