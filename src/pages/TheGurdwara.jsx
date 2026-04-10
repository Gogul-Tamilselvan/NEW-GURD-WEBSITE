import React from 'react';
import ContentPage from '../components/ContentPage';

const TheGurdwara = () => {
  return (
    <ContentPage title="The Gurdwara" imageSrc="/golden_temple.png">
      <h2>History & Welcome</h2>
      <p>
        Shri Guru Tegh Bahadur Gurdwara opened at 32 St Andrew's Drive in the late 1960s, founded by the Bhat Sikh Community. 
        For over 50 years, the local Sikh community has been congregating here every Sunday, sharing langar with all who come.
      </p>
      <p>
        The Gurdwara Sahib has a religious priest (Granthi Ji) who conducts religious duties, and a dedicated committee that manages the affairs of the temple. 
        The Gurdwara also operates as the SGTB Education & Cultural Charity, running Punjabi language classes, Kirtan lessons, and community programs.
      </p>
      
      <h2>Langar</h2>
      <p>
        The Gurdwara Sahib has a free community kitchen called 'Langar' where meals are served to anyone, irrespective of religion, caste, gender, economic status or ethnicity.
        Langar is a fundamental principle of Sikhism, serving to establish equality amongst all people.
      </p>
      
      <h2>First Visit</h2>
      <p>
        When visiting the Gurdwara, please ensure your head is covered with a traditional head covering or a scarf. 
        Please remove your shoes and leave them in the shoe racks provided before entering the main prayer hall.
        Conservative dress is requested; please refrain from wearing shorts or revealing clothing.
        Tobacco, alcohol and intoxicants are strictly prohibited on the premises.
      </p>
    </ContentPage>
  );
};

export default TheGurdwara;
