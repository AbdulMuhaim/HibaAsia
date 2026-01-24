import { useState } from "react";
import PropTypes from "prop-types";

const Button = ({ onClick, text, style, hoverStyle }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <button
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={isHovered ? { ...style, ...hoverStyle } : style}
      className="custom-button"
    >
      {text}
    </button>
  );
};

Button.propTypes = {
  onClick: PropTypes.func,
  text: PropTypes.string.isRequired,
  style: PropTypes.object,
  hoverStyle: PropTypes.object,
};

export default Button;
