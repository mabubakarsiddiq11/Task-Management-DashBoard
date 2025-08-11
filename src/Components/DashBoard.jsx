import LeftSideBar from "./LeftSideBar";
import Center from "./Center";
import { useGetTodosQuery } from "../Redux/Feature/todoApi";
import RightSideBar from "./RightSideBar";
import Modal from "./Modal";
import { useState } from "react";

function DashBoard() {
  const { data, isLoading, iserror } = useGetTodosQuery();
  const [isLeftOpen, setIsLeftOpen] = useState(false);
  const [isRightOpen, setIsRightOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all-tasks');
  

  const handleLeftOpen = (isOpen) => {
    setIsLeftOpen(isOpen);
    if (isOpen) {
      setIsRightOpen(false); // Close right sidebar when left opens
    }
  };

  const handleRightOpen = (isOpen) => {
    setIsRightOpen(isOpen);
    if (isOpen) {
      setIsLeftOpen(false); // Close left sidebar when right opens
    }
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  return (
    <>
      <div className="flex w-full h-screen bg-gray-50 ">
        <LeftSideBar 
          isRightOpen={isRightOpen} 
          onLeftOpen={handleLeftOpen}
          onTabChange={handleTabChange}
        />
        
        <div className="flex-1 w-full">
          <Center data={data} isLoading={isLoading} activeTab={activeTab} />
        </div>
        
        <RightSideBar 
          isLeftOpen={isLeftOpen} 
          onRightOpen={handleRightOpen}
          onOpenModal={handleOpenModal}
        />
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  );
}

export default DashBoard;
