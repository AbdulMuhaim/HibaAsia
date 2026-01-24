import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { IoIosCall } from "react-icons/io";
import PropTypes from "prop-types";

const ImageModal = ({ imageUrl, phoneNumber }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Image thumbnail that opens the modal */}
      <div className="relative cursor-pointer" onClick={toggleModal}>
        <img
          src={imageUrl}
          alt="Click to enlarge"
          className="w-full h-auto rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
        />
        <div className="absolute bottom-4 right-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              window.location.href = `tel:${phoneNumber}`;
            }}
            className="bg-[#1e478e] text-white p-2 rounded-full flex items-center justify-center shadow-lg hover:bg-[#15356e] transition-colors duration-300"
          >
            <IoIosCall className="text-xl" />
          </button>
        </div>
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4">
          <div className="relative max-w-4xl w-full max-h-[90vh]">
            {/* Close button */}
            <button
              onClick={toggleModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors duration-200 z-10"
            >
              <IoMdClose className="text-3xl" />
            </button>

            {/* Image container */}
            <div className="relative h-full w-full bg-white rounded-lg overflow-hidden">
              <img
                src={imageUrl}
                alt="Enlarged view"
                className="w-full h-full object-contain max-h-[80vh]"
              />

              {/* Call Now button */}
              <div className="absolute bottom-6 right-6">
                <a
                  href={`tel:${phoneNumber}`}
                  className="bg-[#1e478e] hover:bg-[#15356e] text-white font-medium py-3 px-6 rounded-full flex items-center gap-2 shadow-xl transition-all duration-300"
                >
                  <IoIosCall className="text-xl" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

ImageModal.propTypes = {
  imageUrl: PropTypes.string.isRequired,
  phoneNumber: PropTypes.string.isRequired,
};

export default ImageModal;
