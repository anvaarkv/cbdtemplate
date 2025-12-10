import BreadCrumb from '@/components/shared/BreadCrumb'
import { useEffect, useState } from 'react'
const ScrollProgress = () => {
  const [percent, setPercent] = useState(0)
  const [percentPara, setPercentPara] = useState(0)

  useEffect(() => {
    window.addEventListener('scroll', () => {
      let winScroll = document.body.scrollTop || document.documentElement.scrollTop
      let height = document.documentElement.scrollHeight - document.documentElement.clientHeight
      setPercent(Math.round((winScroll / height) * 100))

      const paraDiv = document.querySelector('.para')
      paraDiv!.addEventListener('scroll', () => {
        const paraHeight = paraDiv!.scrollHeight - paraDiv!.clientHeight
        setPercentPara(Math.round((paraDiv!.scrollTop / paraHeight) * 100))
      })
    })
  })
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Scroll Progress" items={['Components', 'Scroll Progress']} />
      {/* Scroll Progress */}
      <section className="white-box">
        <div className="fixed top-0 left-0 h-1 z-20 bg-primary-300 duration-1000 ease-in-out" style={{ width: `${percent}%` }}></div>
        <div>
          <div className="n20-box relative">
            <div className="absolute top-12 md:top-14 xl:top-20 left-0 h-1 z-[5] bg-primary-300 ease-in-out duration-1000" style={{ width: `${percentPara}%` }}></div>
            <h4 className="bb-dashed-n40">Scroll Container</h4>
            <div className="h-[300px] overflow-y-auto para">
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was
                popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum. It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a
                more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by
                accident, sometimes on purpose (injected humour and the like). Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum
                passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem
                ipsum dolor sit amet..", comes from a line in section 1.10.32.The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham. Lorem ipsum, dolor sit
                amet consectetur adipisicing elit. Natus quod aperiam tempora perferendis eos vel quia! Hic quisquam necessitatibus est, repellendus modi, nihil, molestias ducimus molestiae ratione eius voluptatem cum eum nemo voluptatum eveniet placeat dolorum esse omnis sed saepe iure enim. Odio illo iusto accusantium eum minus quod commodi nesciunt corrupti deserunt rem dolor nisi sit animi
                vitae corporis delectus error voluptate eos, consequatur in nostrum! Veniam nihil commodi ducimus architecto rerum hic, modi, nesciunt, perferendis expedita reiciendis possimus eaque adipisci? Perspiciatis unde enim non minima, eaque consequuntur illum eveniet ipsum animi. Minima reiciendis fugit, officiis sit placeat nesciunt animi assumenda necessitatibus ad in quo quasi fuga
                facilis. Odio rerum quo animi ad magnam. Neque rerum expedita, dolore quod magnam et quo fugit ut odio consectetur cum. Et neque dicta tenetur? Aspernatur, officia voluptatem cupiditate explicabo enim deleniti odit quo dicta. Quos inventore aut impedit accusamus hic sed maiores eveniet quo magnam, non exercitationem libero nisi. Odio eum cum nemo, placeat sequi recusandae, ut iure
                tenetur dolore rem laboriosam? Deleniti nesciunt voluptatem pariatur porro voluptatum voluptates sapiente! Pariatur, necessitatibus libero totam exercitationem dolor vero error at delectus odit sit a iure doloremque dolorum voluptate non distinctio, commodi perspiciatis maxime aperiam! Libero dignissimos soluta vero totam fugiat voluptatem, quod commodi eligendi quidem iste rem
                amet recusandae placeat quibusdam quae. Itaque, at quasi. Minima excepturi cumque nam suscipit autem nisi, labore accusamus? Illum dolorum voluptatibus dolores eos cupiditate commodi nihil. Animi dolorum veniam dignissimos et necessitatibus commodi accusantium eaque. Itaque aliquid vero quidem voluptate ad voluptatem, velit quos nostrum commodi voluptatum sit ab modi consequatur
                tenetur? Impedit, minima. Voluptatibus magnam mollitia, sequi voluptatem et numquam ipsa libero quae, magni saepe minus blanditiis omnis, totam voluptas optio quod natus consectetur eaque. Iste, debitis provident velit facere iure vero enim asperiores nulla rem. Corrupti voluptatibus nihil doloremque numquam temporibus illo non ratione similique! Libero facilis quidem corporis
                quibusdam, vero ex. Porro reprehenderit itaque soluta veritatis facere dicta deleniti! Repellat enim incidunt, atque nulla molestias, reiciendis doloremque inventore pariatur harum fuga itaque quidem ad aperiam perferendis eius ab laudantium iusto quam earum voluptatum est iste optio quisquam? Voluptatibus delectus facilis voluptate quo iusto itaque sed distinctio veniam culpa
                quidem dignissimos reiciendis, quis iste veritatis blanditiis consequatur odio ab voluptatum aliquid accusamus. Voluptatem distinctio commodi tempora id odit necessitatibus perferendis vitae repellat. Natus atque, dicta delectus, ipsum accusantium cum facilis aperiam sapiente esse officia eaque veniam qui dolore fugiat similique tenetur, ut dignissimos voluptates voluptas dolor
                ipsam. Esse, natus ullam veniam praesentium placeat nisi sequi eos quasi perspiciatis fugiat provident tenetur numquam soluta sit minima aspernatur perferendis? Expedita suscipit voluptates qui tempore, iusto debitis sapiente illo porro possimus deleniti iste. Dignissimos cupiditate eligendi, fuga delectus aliquid dolore sapiente. Rem reprehenderit ratione ipsam a, facere iusto
                quidem fugit sint tempore natus quo veritatis laboriosam at suscipit accusantium debitis? Ducimus incidunt sapiente harum excepturi culpa, cupiditate corrupti aspernatur nostrum assumenda sint, nihil repellendus provident dolore, quia ut molestias doloribus adipisci. Sint, libero dignissimos et commodi a incidunt. look like readable English. Many desktop publishing packages and web
                page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like). Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin
                literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de
                Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections
                1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Natus quod aperiam tempora perferendis eos vel quia! Hic quisquam necessitatibus est, repellendus modi, nihil, molestias ducimus
                molestiae ratione eius voluptatem cum eum nemo voluptatum eveniet placeat dolorum esse omnis sed saepe iure enim. Odio illo iusto accusantium eum minus quod commodi nesciunt corrupti deserunt rem dolor nisi sit animi vitae corporis delectus error voluptate eos, consequatur in nostrum! Veniam nihil commodi ducimus architecto rerum hic, modi, nesciunt, perferendis expedita reiciendis
                possimus eaque adipisci? Perspiciatis unde enim non minima, eaque consequuntur illum eveniet ipsum animi. Minima reiciendis fugit, officiis sit placeat nesciunt animi assumenda necessitatibus ad in quo quasi fuga facilis. Odio rerum quo animi ad magnam. Neque rerum expedita, dolore quod magnam et quo fugit ut odio consectetur cum. Et neque dicta tenetur? Aspernatur, officia
                voluptatem cupiditate explicabo enim deleniti odit quo dicta. Quos inventore aut impedit accusamus hic sed maiores eveniet quo magnam, non exercitationem libero nisi. Odio eum cum nemo, placeat sequi recusandae, ut iure tenetur dolore rem laboriosam? Deleniti nesciunt voluptatem pariatur porro voluptatum voluptates sapiente! Pariatur, necessitatibus libero totam exercitationem
                dolor vero error at delectus odit sit a iure doloremque dolorum voluptate non distinctio, commodi perspiciatis maxime aperiam! Libero dignissimos soluta vero totam fugiat voluptatem, quod commodi eligendi quidem iste rem amet recusandae placeat quibusdam quae. Itaque, at quasi. Minima excepturi cumque nam suscipit autem nisi, labore accusamus? Illum dolorum voluptatibus dolores eos
                cupiditate commodi nihil. Animi dolorum veniam dignissimos et necessitatibus commodi accusantium eaque. Itaque aliquid vero quidem voluptate ad voluptatem, velit quos nostrum commodi voluptatum sit ab modi consequatur tenetur? Impedit, minima. Voluptatibus magnam mollitia, sequi voluptatem et numquam ipsa libero quae, magni saepe minus blanditiis omnis, totam voluptas optio quod
                natus consectetur eaque. Iste, debitis provident velit facere iure vero enim asperiores nulla rem. Corrupti voluptatibus nihil doloremque numquam temporibus illo non ratione similique! Libero facilis quidem corporis quibusdam, vero ex. Porro reprehenderit itaque soluta veritatis facere dicta deleniti! Repellat enim incidunt, atque nulla molestias, reiciendis doloremque inventore
                pariatur harum fuga itaque quidem ad aperiam perferendis eius ab laudantium iusto quam earum voluptatum est iste optio quisquam? Voluptatibus delectus facilis voluptate quo iusto itaque sed distinctio veniam culpa quidem dignissimos reiciendis, quis iste veritatis blanditiis consequatur odio ab voluptatum aliquid accusamus. Voluptatem distinctio commodi tempora id odit
                necessitatibus perferendis vitae repellat. Natus atque, dicta delectus, ipsum accusantium cum facilis aperiam sapiente esse officia eaque veniam qui dolore fugiat similique tenetur, ut dignissimos voluptates voluptas dolor ipsam. Esse, natus ullam veniam praesentium placeat nisi sequi eos quasi perspiciatis fugiat provident tenetur numquam soluta sit minima aspernatur perferendis?
                Expedita suscipit voluptates qui tempore, iusto debitis sapiente illo porro possimus deleniti iste. Dignissimos cupiditate eligendi, fuga delectus aliquid dolore sapiente. Rem reprehenderit ratione ipsam a, facere iusto quidem fugit sint tempore natus quo veritatis laboriosam at suscipit accusantium debitis? Ducimus incidunt sapiente harum excepturi culpa, cupiditate corrupti
                aspernatur nostrum assumenda sint, nihil repellendus provident dolore, quia ut molestias doloribus adipisci. Sint, libero dignissimos et commodi a incidunt.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ScrollProgress
