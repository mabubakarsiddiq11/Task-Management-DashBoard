import LeftSideBar from "./LeftSideBar";
import Center from "./Center";
import { useGetTodosQuery } from "../Redux/Feature/todoSlice";
import RightSideBar from "./RightSideBar";
import Modal from "./Modal";

function DashBoard() {
  const { data: todos, isLoading, iserror } = useGetTodosQuery();
  console.log(todos);

  return (
    <>
      <div className="flex justify-between items-start w-full h-screen bg-gray-50">
        <div className="leftSideBar flex-1 bg-white border-r border-gray-200 h-screen py-4 px-2 overflow-y-auto">
          <LeftSideBar />
        </div>

        <div className="center  bg-white h-screen flex-2  overflow-y-auto">
          <Center todos={todos} isLoading={isLoading} />
        </div>

        <div className="rightSideBar flex-1 bg-gray-50 border-l border-gray-200 h-screen  overflow-y-auto">
          <RightSideBar />
        </div>
      </div>

      {/* <div className="relative">
        <div className="absolute bottom-0 right-5">
          <Modal />
        </div>
      </div> */}
    </>
  );
}

export default DashBoard;
