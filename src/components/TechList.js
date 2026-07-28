// TechList.js
import React from 'react';
import './TechList.css';

const TechList = () => {
  const Languages = ['Java', 'Python', 'C', 'C++', 'SQL','JavaScript','OCaml'];
  const Frameworks = ['Node.js', 'React.js', 'Tailwind CSS', 'HTML5', 'Express.js', 'Flask', 'Streamlit'];
  const Tools = ['Git', 'GitHub', 'Jira', 'AWS', 'Azure', 'GCP', 'Docker', 'Argo-workflows']
  const BigData = ['Apache Kafka', 'Cassandra', 'Spark', 'Hadoop', 'SnowFlake', 'MySQL', 'PostgreSQL', 'DBT', 'MongoDB']
  const MIDS = ['PyTorch', 'TensorFlow', 'Scikitlearn', 'Azure-AI', 'Langchain', 'LlamaIndex', 'SciPy', 'NumPy', 'Pandas', 'OpenCV', 'Selenium', 'Transformers','BeautifulSoup','SpaCy'];
  return (
    <div className="tech-list">
      <h1>Technologies</h1>
      <div className="tech-container"> {/* New container for flex layout */}
        <p>Languages {'=>'}</p>
        <ul>
          {Languages.map((tech, index) => (
            <li style={{backgroundColor: "darkblue"}} key={index}>{tech}</li>
          ))}
        </ul>
      </div>
      <div className="tech-container">
        <p>Machine Learning & Data Science{'=>'}</p>
        <ul>
          {MIDS.map((tech, index) => (
            <li style={{backgroundColor: "#355E3B"}} key={index}>{tech}</li>
          ))}
        </ul>
      </div>
      <div className="tech-container"> {/* New container for flex layout */}
        <p>Tools {'=>'}</p>
        <ul>
          {Tools.map((tech, index) => (
            <li style={{backgroundColor: "black"}} key={index}>{tech}</li>
          ))}
        </ul>
      </div>
      <div className="tech-container">
        <p>Big Data {'=>'}</p>
        <ul>
          {BigData.map((tech, index) => (
            <li style={{backgroundColor: "#FF5733"}} key={index}>{tech}</li>
          ))}
        </ul>
      </div>
      <div className="tech-container"> {/* New container for flex layout */}
        <p>Web Development {'=>'}</p>
        <ul>
          {Frameworks.map((tech, index) => (
            <li key={index}>{tech}</li>
          ))}
        </ul>
      </div>
    </div>

  );
};


export default TechList;