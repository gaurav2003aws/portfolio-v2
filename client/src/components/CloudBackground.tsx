import React, { useEffect } from 'react';

const NeuralBackground: React.FC = () => {
  useEffect(() => {
    const bg = document.querySelector('.neural-bg') as HTMLElement;
    if (!bg) return;

    // Create neurons
    const neurons: HTMLElement[] = [];
    const connections: HTMLElement[] = [];
    
    // Generate random neurons
    for (let i = 0; i < 50; i++) {
      const neuron = document.createElement('div');
      neuron.className = 'neuron';
      neuron.style.left = Math.random() * 100 + '%';
      neuron.style.top = Math.random() * 100 + '%';
      neuron.style.animationDelay = Math.random() * 3 + 's';
      bg.appendChild(neuron);
      neurons.push(neuron);
    }

    // Create connections between nearby neurons
    neurons.forEach((neuron1, i) => {
      neurons.slice(i + 1).forEach(neuron2 => {
        const rect1 = neuron1.getBoundingClientRect();
        const rect2 = neuron2.getBoundingClientRect();
        const distance = Math.sqrt(
          Math.pow(rect1.left - rect2.left, 2) + Math.pow(rect1.top - rect2.top, 2)
        );

        if (distance < 200 && Math.random() > 0.7) {
          const connection = document.createElement('div');
          connection.className = 'connection';
          
          const angle = Math.atan2(rect2.top - rect1.top, rect2.left - rect1.left);
          const length = distance;
          
          connection.style.width = length + 'px';
          connection.style.left = parseFloat(neuron1.style.left) + '%';
          connection.style.top = parseFloat(neuron1.style.top) + '%';
          connection.style.transform = `rotate(${angle}rad)`;
          connection.style.transformOrigin = '0 0';
          connection.style.animationDelay = Math.random() * 4 + 's';
          
          bg.appendChild(connection);
          connections.push(connection);
        }
      });
    });

    return () => {
      neurons.forEach(neuron => neuron.remove());
      connections.forEach(connection => connection.remove());
    };
  }, []);

  return <div className="neural-bg"></div>;
};

export default NeuralBackground;
