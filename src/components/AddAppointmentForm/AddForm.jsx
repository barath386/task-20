import React, { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addAppointment } from '../../features/appointmentsSlice';
import { selectDoctor } from '../../features/doctorSlice';
import * as S from './AddForm.styles';

const AddForm = () => {
  // 🎯 REFS: Direct-ah DOM elements-ah capture panna use panroam. No state overhead!
  const patientRef = useRef();
  const dateRef = useRef();
  
  const doctor = useSelector(selectDoctor);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🕵️ Direct Extraction: Submitting pothu mattum value-ah edukirom
    const patientName = patientRef.current.value;
    const date = dateRef.current.value;

    if (patientName && date) {
      // 🚀 REDUX POWER: Direct-ah dispatch panroam. 
      // AES Encryption logic slice-la irukura 'prepare' method-la automatic-ah nadakkum.
      dispatch(addAppointment(patientName, date, doctor.name));

      // 🧹 CLEAN RESET: Single line-la full form elements-ah clear panroam
      e.target.reset();
    }
  };

  return (
    <S.FormCard className="fade-in">
      <S.StyledForm onSubmit={handleSubmit}>
        <S.FormGroup>
          <label>👤 Patient Name</label>
          <input 
            type="text" 
            placeholder="Enter full name"
            ref={patientRef} 
            required
          />
        </S.FormGroup>

        <S.FormGroup>
          <label>📅 Date & Time</label>
          <input 
            type="datetime-local" 
            ref={dateRef} 
            required
          />
        </S.FormGroup>

        <S.FormGroup>
          <label>👨‍⚕️ Assigned Doctor</label>
          <input type="text" value={doctor.name} disabled />
        </S.FormGroup>

        <S.SubmitButton type="submit">
          <span>➕</span> Book Now
        </S.SubmitButton>
      </S.StyledForm>
    </S.FormCard>
  );
};

export default AddForm;