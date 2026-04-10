import React from 'react';
import ContentPage from '../components/ContentPage';

const Education = () => {
  return (
    <ContentPage title="Education" imageSrc="/education_card.png">
      <h2>Punjabi & Gurmukhi Classes</h2>
      <p>
        Learning Punjabi and the Gurmukhi script is essential for connecting with the Guru Granth Sahib Ji. 
        We offer classes for children and adults of all levels every Sunday.
      </p>
      <ul>
        <li><strong>Beginners:</strong> Alphabet, basic vocabulary, and reading simple words.</li>
        <li><strong>Intermediate:</strong> Reading fluency, basic grammar, and writing.</li>
        <li><strong>Advanced:</strong> Reading Gurbani, translation, and advanced grammar.</li>
      </ul>

      <h2>Kirtan (Music) Lessons</h2>
      <p>
        Instruction in Harmonium and Tabla is provided by experienced teachers. Students learn traditional classical Raags as well as popular Kirtan tunes.
      </p>
      <ul>
        <li><strong>Tabla Classes:</strong> Sunday 11:00 AM - 1:00 PM</li>
        <li><strong>Harmonium & Vocal:</strong> Sunday 12:00 PM - 2:00 PM</li>
      </ul>
      
      <h2>Youth Group & Activities</h2>
      <p>
        We organize regular workshops, youth camps, and sports activities to keep the younger generation engaged and connected to their roots and community.
      </p>
    </ContentPage>
  );
};

export default Education;
