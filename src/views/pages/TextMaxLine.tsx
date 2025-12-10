import BreadCrumb from '@/components/shared/BreadCrumb'
import CodeHighlight from '@/components/shared/CodeHighlight'

const TextMaxLine = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Text Max Line" items={['Components', 'Text Max Line']} />

      {/* Text Max Line */}

      <div className="white-box space-y-4 xl:space-y-6">
        <div className="n20-box">
          <h4 className="bb-dashed-n40">1 Line</h4>
          <CodeHighlight>
            <p className="max-one-line">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sunt atque quasi eaque eligendi praesentium vel laboriosam inventore exercitationem laudantium. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cumque aliquid neque magni repellendus delectus labore voluptas, at quaerat dolor amet ullam vitae similique placeat minima quasi vel! Molestias rem sed reprehenderit
              laboriosam autem ea incidunt, mollitia magnam temporibus, iusto odit, excepturi ipsum cumque nemo minus ducimus illo. Optio, excepturi minima!
            </p>
            {`<p className="max-one-line">Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sunt atque quasi eaque eligendi praesentium vel laboriosam inventore exercitationem laudantium. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cumque aliquid neque magni repellendus delectus labore voluptas, at quaerat dolor amet ullam vitae similique placeat minima quasi vel! Molestias rem sed reprehenderit laboriosam autem ea incidunt, mollitia magnam temporibus, iusto odit, excepturi ipsum cumque nemo minus ducimus illo. Optio, excepturi minima!</p>`}
          </CodeHighlight>
        </div>
        <div className="n20-box">
          <h4 className="bb-dashed-n40">2 Line</h4>
          <CodeHighlight>
            <p className="max-two-line">
              Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium, est numquam illum facilis officiis et eius nihil id. Fugit perferendis reiciendis, nemo ducimus quaerat enim architecto soluta possimus eligendi aperiam quis tempore velit delectus quas quisquam cum asperiores illum quia! consectetur adipisicing elit. Enim sunt atque quasi eaque eligendi
              praesentium vel laboriosam inventore exercitationem laudantium. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            </p>
            {`<p className="max-two-line">Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sunt atque quasi eaque eligendi praesentium vel laboriosam inventore exercitationem laudantium. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>`}
          </CodeHighlight>
        </div>
        <div className="n20-box">
          <h4 className="bb-dashed-n40">3 Line</h4>
          <CodeHighlight>
            <p className="max-three-line">
              Lorem ipsum dolor sit amet Lorem ipsum dolor, sit amet consectetur adipisicing elit. Recusandae quia repellendus suscipit harum voluptates adipisci. Accusamus magni fugiat et fugit exercitationem, ut rem cupiditate blanditiis repellat quod maxime vitae tenetur maiores! Quidem quo iure eveniet optio quaerat. Possimus, maxime itaque. consectetur adipisicing elit. Enim sunt atque quasi
              eaque eligendi praesentium vel laboriosam inventore exercitationem laudantium. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            </p>
            {`<p className="max-three-line">Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sunt atque quasi eaque eligendi praesentium vel laboriosam inventore exercitationem laudantium. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>`}
          </CodeHighlight>
        </div>
        <div className="n20-box">
          <h4 className="bb-dashed-n40">4 Line</h4>
          <CodeHighlight>
            <p className="max-four-line">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sunt atque quasi eaque eligendi praesentium vel laboriosam inventore exercitationem laudantium. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Praesentium itaque ab ex iusto. Quod autem nostrum aperiam iusto dignissimos quaerat. Id maiores,
              obcaecati consectetur doloremque blanditiis quis esse tempora eligendi earum placeat fugit a quidem neque inventore repudiandae natus? Ea veniam aspernatur non aliquid? Qui tempora accusantium odio quia sit enim dolores provident debitis accusamus. Nulla itaque vel facilis saepe culpa repellat velit neque suscipit aliquam quod ad nihil sapiente ea deleniti voluptates praesentium,
              eius facere, tempore dignissimos odit eos recusandae dolore. Maxime distinctio, deserunt eaque, atque delectus, modi rem unde aperiam deleniti totam blanditiis consequuntur sed cupiditate accusamus et.
            </p>
            {`<p className="max-four-line">Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sunt atque quasi eaque eligendi praesentium vel laboriosam inventore exercitationem laudantium. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>`}
          </CodeHighlight>
        </div>
        <div className="n20-box">
          <h4 className="bb-dashed-n40">As Link</h4>
          <CodeHighlight>
            <a href="#" className="max-three-line text-primary-300 hover:underline">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sunt atque quasi eaque eligendi Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum aliquam, molestias qui commodi ab in possimus voluptates, ipsam dolor debitis temporibus. Esse veritatis saepe fugit repellat commodi eligendi dignissimos corrupti praesentium vitae earum rerum quidem officia fuga illum, totam
              dolorum obcaecati? Totam, ut veniam! Repudiandae dolore tenetur libero quidem facere laboriosam voluptates optio, error quod debitis veniam delectus aut ipsum eius quisquam nulla unde possimus necessitatibus, hic provident? Provident esse fugiat ducimus enim sed perferendis minus aperiam? Aperiam, corporis magnam nisi voluptas odio in? Esse aspernatur, at doloribus recusandae
              repudiandae dicta explicabo incidunt nemo necessitatibus ab voluptate minima aliquid quia. praesentium vel laboriosam inventore exercitationem laudantium.
            </a>
            {`<a href="#" className="max-three-line text-primary-300 hover:underline">
  Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sunt atque quasi eaque eligendi praesentium vel laboriosam inventore exercitationem laudantium.
</a>`}
          </CodeHighlight>
        </div>
        <div className="n20-box">
          <h4 className="bb-dashed-n40">Persistent</h4>
          <CodeHighlight>
            <p className="p-2 rounded-xl border border-neutral-30 bg-neutral-0 dark:bg-neutral-904 max-3-line h-16 overflow-hidden dark:border-neutral-500">
              Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corrupti tenetur consequatur nam dolorem nemo eum reprehenderit esse, tempora reiciendis provident aperiam recusandae laudantium voluptatum dolorum nesciunt ducimus voluptates laboriosam molestias optio minus! Neque illum fugit dolores. Delectus quaerat, ratione blanditiis totam est magni reiciendis,
              laudantium necessitatibus repellat nemo rerum cumque placeat et modi dolorum porro qui? Consequatur maiores modi blanditiis illum nisi hic aperiam consectetur aliquid eaque libero repudiandae eveniet corrupti omnis, dicta quia voluptate. Illum iure dolore minus magnam animi? Totam eaque consequuntur, ipsum cum asperiores error sapiente quas accusantium distinctio molestiae eum enim
              placeat aperiam ipsam adipisci laboriosam?{' '}
            </p>
            {`<p className="p-2 rounded-xl border border-neutral-30 bg-neutral-0 dark:bg-neutral-904 max-3-line h-16 overflow-hidden dark:border-neutral-500">Lorem ipsum dolor sit amet</p>`}
          </CodeHighlight>
        </div>
      </div>
    </div>
  )
}

export default TextMaxLine
