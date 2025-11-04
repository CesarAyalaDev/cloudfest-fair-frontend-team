const InfoSection = () => {
  return (
    <div className="fair-security-info">
      <h2>About This Dashboard</h2>
      <p>This security dashboard integrates with:</p>
      <ul>
        <li>
          <strong>FAIR Package Manager</strong> - Federated WordPress package
          distribution using DIDs
        </li>
        <li>
          <strong>PatchStack</strong> - WordPress vulnerability database
        </li>
        <li>
          <strong>AspireCloud</strong> - Open-source WordPress package API
        </li>
      </ul>
    </div>
  );
};

export default InfoSection;
