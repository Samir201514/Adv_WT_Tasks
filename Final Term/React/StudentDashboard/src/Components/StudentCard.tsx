interface IStudent {
  name: string;
  id: string;
  avatar: string;
  gpa: number;
  major: string;
}

export default function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
}: IStudent) {
  return (
    <>
      <div className="studentCard">
        <h2> Student Card </h2>
        <p>
          <img src={avatar} width="50px" />
        </p>
        <p> Name : {name}</p>
        <p> Id : {id}</p>
        <p> GPA : {gpa}</p>
        <p> Major : {major}</p>
      </div>
    </>
  );
}
