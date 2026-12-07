import Typewriter from 'typewriter-effect';

const Type = () => {
  return (
    <div className="text-custom-accent mb-8 h-20 font-mono text-4xl font-bold md:text-6xl">
      <Typewriter
        options={{
          strings: [
            'AI Engineer',
            'Automation Engineer',
            'AI Agent Builder',
            'Tea Lover',
            'Student',
          ],
          autoStart: true,
          loop: true,
          deleteSpeed: 50,
        }}
      />
    </div>
  );
};

export default Type;
