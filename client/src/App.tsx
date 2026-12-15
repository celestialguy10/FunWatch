import ReactPlayer from "react-player";

const App = () => {
  return (
    <div className="h-screen w-screen flex justify-center  items-center">
      '
      <ReactPlayer
        src="https://www.youtube.com/watch?v=LXb3EKWsInQ"
        height="360px"
        width="640px"
        controls={true}
      />
    </div>
  );
};

export default App;
