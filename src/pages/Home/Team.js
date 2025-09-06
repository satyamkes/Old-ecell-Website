import './TeamCard.css';
import Section_Title from '../../components/Title';
import { 
  Executive_Team, 
  Design_Team, 
  Content_Team, 
  Outreach_Team, 
  Alumni_Team, 
  Finance_Team, 
  Tech_Team, 
  Startup_Team, 
  Events_Team 
} from "./TeamData";
import TeamCard from "./TeamCard";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const Team = () => {
  const renderGroup = (title, teamData) => (
    <>
      <Section_Title title={title} />
      <motion.div 
        className="group-set"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6, staggerChildren: 0.2 }}
      >
        {teamData.map((Member) => (
          <motion.div key={Member.index} variants={fadeInUp}>
            <TeamCard props={Member} />
          </motion.div>
        ))}
      </motion.div>
    </>
  );

  return (
    <div className='team_page'>
      {renderGroup("Executive Team", Executive_Team)}
      {renderGroup("Design Team", Design_Team)}
      {renderGroup("Content Team", Content_Team)}
      {renderGroup("Outreach Team", Outreach_Team)}
      {renderGroup("Alumni Team", Alumni_Team)}
      {renderGroup("Finance Team", Finance_Team)}
      {renderGroup("Technical Team", Tech_Team)}
      {renderGroup("Startup Team", Startup_Team)}
      {renderGroup("Event Management Team", Events_Team)}
    </div>
  );
};

export default Team;
