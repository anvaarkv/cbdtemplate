const Notification = () => {
  return (
    <div className="flex flex-col gap-4 xxl:gap-6">
      <div className="n20-box">
        <h5 className="bb-dashed-n40">Activity</h5>
        <ul className="flex flex-col gap-4 xxl:gap-6">
          <li className="flex justify-between items-center">
            <p className="m-text">Email me when someone comments onmy article</p>
            <label htmlFor="switch1" className="switch flex justify-center">
              <input id="switch1" type="checkbox" />
              <span className="inner primary"></span>
            </label>
          </li>
          <li className="flex justify-between items-center">
            <p className="m-text">Email me when someone answers on my form</p>
            <label htmlFor="switch4" className="switch flex justify-center">
              <input id="switch4" type="checkbox" />
              <span className="inner primary"></span>
            </label>
          </li>
          <li className="flex justify-between items-center">
            <p className="m-text">Email me hen someone follows me</p>
            <label htmlFor="switch71" className="switch flex justify-center">
              <input id="switch71" type="checkbox" defaultChecked />
              <span className="inner primary"></span>
            </label>
          </li>
        </ul>
      </div>

      <div>
        <div className="bb-dashed-n30">
          <div className="n20-box">
            <h5 className="bb-dashed-n40">Application</h5>
            <ul className="flex flex-col gap-4 xxl:gap-6">
              <li className="flex justify-between items-center">
                <p className="m-text">News and announcements</p>
                <label htmlFor="switch5" className="switch flex justify-center">
                  <input id="switch5" type="checkbox" defaultChecked />
                  <span className="inner primary"></span>
                </label>
              </li>
              <li className="flex justify-between items-center">
                <p className="m-text">Weekly product updates</p>
                <label htmlFor="switch6" className="switch flex justify-center">
                  <input id="switch6" type="checkbox" />
                  <span className="inner primary"></span>
                </label>
              </li>
              <li className="flex justify-between items-center">
                <p className="m-text">Weekly blog digest</p>
                <label htmlFor="switch7" className="switch flex justify-center">
                  <input id="switch7" type="checkbox" defaultChecked />
                  <span className="inner primary"></span>
                </label>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex gap-4">
          <button className="btn-primary">Save Changes</button>
          <button className="btn-primary-outlined">Cancel</button>
        </div>
      </div>
    </div>
  )
}

export default Notification
