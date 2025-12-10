import BreadCrumb from '@/components/shared/BreadCrumb'
import styled from '@emotion/styled'
import { Tooltip, tooltipClasses, TooltipProps } from '@mui/material'
import Fade from '@mui/material/Fade'
import Zoom from '@mui/material/Zoom'
const longText = `
Aliquam eget finibus ante, non facilisis lectus. Sed vitae dignissim est, vel aliquam tellus.
Praesent non nunc mollis, fermentum neque at, semper arcu.
Nullam eget est sed sem iaculis gravida eget vitae justo.
`
const CustomWidthTooltip = styled(({ className, ...props }: TooltipProps) => <Tooltip {...props} classes={{ popper: className }} />)({
  [`& .${tooltipClasses.tooltip}`]: {
    maxWidth: 500
  }
})

const NoMaxWidthTooltip = styled(({ className, ...props }: TooltipProps) => <Tooltip {...props} classes={{ popper: className }} />)({
  [`& .${tooltipClasses.tooltip}`]: {
    maxWidth: 'none'
  }
})
const ToolTipPage = () => {
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Tooltip" items={['Pages', 'Tooltip']} />

      <section className="white-box">
        <div className="grid grid-cols-12 gap-4 lg:gap-6">
          <div className="col-span-12 md:col-span-6">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Simple</h4>
              <div className="flex items-center flex-wrap justify-center gap-4">
                <Tooltip placement="top" title="Delete" className="text-3xl text-primary-300">
                  <i className="las la-trash"></i>
                </Tooltip>
                <Tooltip placement="top" title="Add" className="hover:shadow-primary flex items-center justify-center size-12 rounded-full bg-primary-300 text-2xl text-neutral-0 duration-300">
                  <i className="las la-plus"></i>
                </Tooltip>
                <Tooltip placement="top" title="Delete" className="text-3xl text-secondary-300">
                  <i className="las la-trash"></i>
                </Tooltip>
                <Tooltip placement="top" title="Add" className="hover:shadow-secondary flex items-center justify-center size-12 rounded-full bg-secondary-300 text-2xl text-neutral-0 duration-300">
                  <i className="las la-plus"></i>
                </Tooltip>
                <Tooltip placement="top" title="This is button tooltip" className="btn-info-outlined">
                  <span>Button</span>
                </Tooltip>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Arrow</h4>
              <div className="flex items-center justify-center gap-4">
                <Tooltip placement="top" arrow title="Add" className="hover:shadow-primary flex items-center justify-center size-12 rounded-full bg-primary-300 text-2xl text-neutral-0 duration-300">
                  <i className="las la-plus"></i>
                </Tooltip>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Variable Width</h4>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Tooltip title={longText}>
                  <span className="font-semibold">Default Width [300px]</span>
                </Tooltip>
                <CustomWidthTooltip title={longText}>
                  <span className="font-semibold">Default Width [500px]</span>
                </CustomWidthTooltip>
                <NoMaxWidthTooltip title={longText}>
                  <span className="font-semibold">No Wrapping</span>
                </NoMaxWidthTooltip>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Transitions</h4>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Tooltip arrow title="Add" placement="top">
                  <span className="font-semibold">Perspective</span>
                </Tooltip>
                <Tooltip arrow title="Add" placement="top" TransitionComponent={Fade} TransitionProps={{ timeout: 600 }}>
                  <span className="font-semibold">Fade</span>
                </Tooltip>
                <Tooltip arrow placement="top" title="Add" TransitionComponent={Zoom}>
                  <span className="font-semibold">Zoom</span>
                </Tooltip>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6">
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Positioned</h4>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Tooltip placement="top-start" arrow title="Top-Start" className="px-5 py-3 font-medium">
                  <span>Top Start</span>
                </Tooltip>
                <Tooltip placement="top" arrow title="Top" className="px-5 py-3 font-medium">
                  <span>Top</span>
                </Tooltip>
                <Tooltip placement="top-end" arrow title="Top-End" className="px-5 py-3 font-medium">
                  <span>Top End</span>
                </Tooltip>
                <Tooltip placement="left-start" arrow title="Left-Start" className="px-5 py-3 font-medium">
                  <span>Left Start</span>
                </Tooltip>
                <Tooltip placement="left" arrow title="Left" className="px-5 py-3 font-medium">
                  <span>Left</span>
                </Tooltip>
                <Tooltip placement="left-end" arrow title="Left End" className="px-5 py-3 font-medium">
                  <span>Left End</span>
                </Tooltip>
                <Tooltip placement="right-start" arrow title="Right-Start" className="px-5 py-3 font-medium">
                  <span>Right Start</span>
                </Tooltip>
                <Tooltip placement="right" arrow title="Right" className="px-5 py-3 font-medium">
                  <span>Right</span>
                </Tooltip>
                <Tooltip placement="right-end" arrow title="Right End" className="px-5 py-3 font-medium">
                  <span>Right End</span>
                </Tooltip>
                <Tooltip placement="bottom-start" arrow title="Bottom Start" className="px-5 py-3 font-medium">
                  <span>Bottom Start</span>
                </Tooltip>
                <Tooltip placement="bottom" arrow title="Bottom" className="px-5 py-3 font-medium">
                  <span>Bottom</span>
                </Tooltip>
                <Tooltip placement="bottom-end" arrow title="Bottom End" className="px-5 py-3 font-medium">
                  <span>Bottom End</span>
                </Tooltip>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ToolTipPage
