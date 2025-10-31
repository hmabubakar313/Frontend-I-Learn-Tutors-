export default function JotFormQuiz() {
  const handleIframeLoad = () => {
    window.scrollTo(0, 0);
  };

  return (
    <div className="w-full flex justify-center items-center">
      <iframe
        id="JotFormIFrame-252051353072446"
        title="Mini Math Quiz"
        src="https://form.jotform.com/252051353072446"
        allow="geolocation; microphone; camera; fullscreen; payment"
        frameBorder="0"
        style={{
          minWidth: "100%",
          maxWidth: "100%",
          height: "1000px",
          border: "none",
        }}
        scrolling="yes"
        onLoad={handleIframeLoad}
      ></iframe>
    </div>
  );
}
