import BreadCrumb from '@/components/shared/BreadCrumb'
import CodeHighlight from '@/components/shared/CodeHighlight'

const Progress = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Progress" items={['Components', 'Progress']} />
      <section className="white-box">
        <div className="space-y-4 xxl:space-y-6">
          <div className="white-box">
            <p className="l-text mb-6 font-medium">Circular One </p>
            <CodeHighlight>
              <div className="flex flex-wrap gap-6">
                <span className="progress-loader default"></span>
                <span className="progress-loader primary"></span>
                <span className="progress-loader secondary"></span>
                <span className="progress-loader info"></span>
                <span className="progress-loader success"></span>
                <span className="progress-loader error"></span>
                <span className="progress-loader warning"></span>
                <span className="progress-loader light"></span>
              </div>
              {`<div className="flex flex-wrap gap-6">
  <span className="progress-loader default"></span>
  <span className="progress-loader primary"></span>
  <span className="progress-loader secondary"></span>
  <span className="progress-loader info"></span>
  <span className="progress-loader success"></span>
  <span className="progress-loader error"></span>
  <span className="progress-loader warning"></span>
  <span className="progress-loader light"></span>
</div>`}
            </CodeHighlight>
          </div>
          <div className="white-box">
            <p className="l-text mb-6 font-medium">Circular Two</p>
            <CodeHighlight>
              <div className="flex flex-wrap gap-6">
                <span className="progress-loader primary"></span>
                <span className="progress-loader primary half"></span>
                <span className="progress-loader primary one-third"></span>
                <span className="progress-loader primary full"></span>
              </div>
              {`<div className="flex flex-wrap gap-6">
  <span className="progress-loader primary"></span>
  <span className="progress-loader primary half"></span>
  <span className="progress-loader primary one-third"></span>
  <span className="progress-loader primary full"></span>
</div>`}
            </CodeHighlight>
          </div>
          <div className="white-box">
            <p className="l-text mb-6 font-medium">Circular Three</p>
            <CodeHighlight>
              <div className="flex flex-wrap items-center gap-6">
                <span className="progress-loader primary sm"></span>
                <span className="progress-loader primary md"></span>
                <span className="progress-loader primary"></span>
                <span className="progress-loader primary lg"></span>
                <span className="progress-loader primary xl"></span>
                <span className="progress-loader primary xxl"></span>
              </div>
              {`<div className="flex flex-wrap items-center gap-6">
  <span className="progress-loader primary sm"></span>
  <span className="progress-loader primary md"></span>
  <span className="progress-loader primary"></span>
  <span className="progress-loader primary lg"></span>
  <span className="progress-loader primary xl"></span>
  <span className="progress-loader primary xxl"></span>
</div>`}
            </CodeHighlight>
          </div>
          <div className="white-box">
            <p className="l-text mb-6 font-medium">Linear One</p>
            <CodeHighlight>
              <div className="flex flex-col gap-6">
                <span className="linear-one default"></span>
                <span className="linear-one primary"></span>
                <span className="linear-one secondary"></span>
                <span className="linear-one info"></span>
                <span className="linear-one success"></span>
                <span className="linear-one error"></span>
                <span className="linear-one warning"></span>
                <span className="linear-one light"></span>
              </div>
              {` <div className="flex flex-col gap-6">
  <span className="linear-one default"></span>
  <span className="linear-one primary"></span>
  <span className="linear-one secondary"></span>
  <span className="linear-one info"></span>
  <span className="linear-one success"></span>
  <span className="linear-one error"></span>
  <span className="linear-one warning"></span>
  <span className="linear-one light"></span>
</div>`}
            </CodeHighlight>
          </div>
          <div className="white-box">
            <p className="l-text mb-6 font-medium">Linear Two</p>
            <CodeHighlight>
              <div className="flex flex-col gap-6">
                <span className="linear-two default"></span>
                <span className="linear-two primary"></span>
                <span className="linear-two secondary"></span>
                <span className="linear-two info"></span>
                <span className="linear-two success"></span>
                <span className="linear-two error"></span>
                <span className="linear-two warning"></span>
                <span className="linear-two light"></span>
              </div>
              {`<div className="flex flex-col gap-6">
  <span className="linear-two default"></span>
  <span className="linear-two primary"></span>
  <span className="linear-two secondary"></span>
  <span className="linear-two info"></span>
  <span className="linear-two success"></span>
  <span className="linear-two error"></span>
  <span className="linear-two warning"></span>
  <span className="linear-two light"></span>
</div>`}
            </CodeHighlight>
          </div>
          <div className="white-box">
            <p className="l-text mb-6 font-medium">Linear Three</p>
            <CodeHighlight>
              <div className="flex flex-col gap-6">
                <span className="linear-three default"></span>
                <span className="linear-three primary"></span>
                <span className="linear-three secondary"></span>
                <span className="linear-three info"></span>
                <span className="linear-three success"></span>
                <span className="linear-three error"></span>
                <span className="linear-three warning"></span>
                <span className="linear-three light"></span>
              </div>
              {`<div className="flex flex-col gap-6">
  <span className="linear-three default"></span>
  <span className="linear-three primary"></span>
  <span className="linear-three secondary"></span>
  <span className="linear-three info"></span>
  <span className="linear-three success"></span>
  <span className="linear-three error"></span>
  <span className="linear-three warning"></span>
  <span className="linear-three light"></span>
</div>`}
            </CodeHighlight>
          </div>
          <div className="white-box">
            <p className="l-text mb-6 font-medium">Linear Four</p>
            <CodeHighlight>
              <div className="flex flex-col gap-6">
                <span className="linear-four default"></span>
                <span className="linear-four primary"></span>
                <span className="linear-four secondary"></span>
                <span className="linear-four info"></span>
                <span className="linear-four success"></span>
                <span className="linear-four error"></span>
                <span className="linear-four warning"></span>
                <span className="linear-four light"></span>
              </div>
              {` <div className="flex flex-col gap-6">
  <span className="linear-four default"></span>
  <span className="linear-four primary"></span>
  <span className="linear-four secondary"></span>
  <span className="linear-four info"></span>
  <span className="linear-four success"></span>
  <span className="linear-four error"></span>
  <span className="linear-four warning"></span>
  <span className="linear-four light"></span>
</div>`}
            </CodeHighlight>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Progress
