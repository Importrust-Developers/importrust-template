import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import logo from "../../assets/icon.webp";

const Loading = () => {
  const antIcon = (
    <LoadingOutlined
      style={{ fontSize: 48, color: "#ffffff" }}
      spin
    />
  );

  return (
    <div className="flex justify-center items-center">
      <div className="relative flex justify-center items-center">
        <Spin indicator={antIcon} size="large" />
        <img
          src={logo}
          alt="logo"
          className="absolute w-5 h-5 animate-pulse"
          style={{
            filter: "brightness(0) invert(1)",
            opacity: 0.9,
          }}
        />
      </div>
    </div>
  );
};

export default Loading;
