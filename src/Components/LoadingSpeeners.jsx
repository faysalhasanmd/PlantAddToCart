import React from "react";
import { HashLoader } from "react-spinners";

const LoadingSpeeners = () => {
  return (
    <div>
      <p className="flex items-center justify-center mt-15 mb-15">
        <HashLoader color="blue"></HashLoader>
      </p>
    </div>
  );
};

export default LoadingSpeeners;
<p>
  <HashLoader />
</p>;
