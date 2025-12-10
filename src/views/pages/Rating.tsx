import BreadCrumb from '@/components/shared/BreadCrumb'
import styled from '@emotion/styled'
import { Box, IconContainerProps, Rating, Stack } from '@mui/material'
import { useState } from 'react'
const StyledRating = styled(Rating)({
  '& .MuiRating-iconFilled': {
    color: '#ff6d75'
  },
  '& .MuiRating-iconHover': {
    color: '#ff3d47'
  }
})
const customIcons: {
  [index: string]: {
    icon: React.ReactElement
    label: string
  }
} = {
  1: {
    icon: <i className="las la-tired"></i>,
    label: 'Very Dissatisfied'
  },
  2: {
    icon: <i className="las la-frown"></i>,
    label: 'Dissatisfied'
  },
  3: {
    icon: <i className="las la-meh"></i>,
    label: 'Neutral'
  },
  4: {
    icon: <i className="las la-smile"></i>,
    label: 'Satisfied'
  },
  5: {
    icon: <i className="las la-grin"></i>,
    label: 'Very Satisfied'
  }
}

function IconContainer(props: IconContainerProps) {
  const { value, ...other } = props
  return <span {...other}>{customIcons[value].icon}</span>
}

const StarRating = () => {
  const [value, setValue] = useState(4)
  const [value10, setValue10] = useState(8)
  const [hover, setHover] = useState(-1)
  const handleChange = (event: React.SyntheticEvent, newValue: number | null) => {
    setValue10(newValue as number)
  }
  const labels: { [index: string]: string } = {
    0.5: 'Useless',
    1: 'Useless+',
    1.5: 'Poor',
    2: 'Poor+',
    2.5: 'Ok',
    3: 'Ok+',
    3.5: 'Good',
    4: 'Good+',
    4.5: 'Excellent',
    5: 'Excellent+'
  }

  function getLabelText(value: number) {
    return `${value} Star${value !== 1 ? 's' : ''}, ${labels[value]}`
  }
  return (
    <div className="space-y-4 xxl:space-y-6">
      <BreadCrumb title="Rating" items={['Components', 'Rating']} />
      <section className="white-box">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          <div>
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Controlled</h4>
              <Rating classes={{ icon: 'text-3xl' }} value={value} name="simple-controlled" />
            </div>
          </div>
          <div>
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Read Only</h4>
              <Rating classes={{ icon: 'text-3xl' }} name="read-only" value={value} readOnly />
            </div>
          </div>
          <div>
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Disabled</h4>
              <Rating classes={{ icon: 'text-3xl' }} name="read-only" value={value} disabled />
            </div>
          </div>
          {/* <!-- Pristine --> */}
          <div>
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Pristine</h4>
              <Rating name="no-value" classes={{ icon: 'text-3xl' }} value={null} />
            </div>
          </div>
          <div>
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Custom Empty Icon</h4>
              <Rating classes={{ icon: 'text-3xl' }} value={value} name="simple-controlled" />
            </div>
          </div>
          {/* <!-- Custom icon and color --> */}
          <div>
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Custom Icon and Color</h4>
              <StyledRating classes={{ icon: 'text-3xl' }} name="customized-color" defaultValue={2} getLabelText={(value) => `${value} Heart${value !== 1 ? 's' : ''}`} precision={0.5} icon={<i className="las la-heart"></i>} emptyIcon={<i className="las la-heart"></i>} />
            </div>
          </div>
          {/* <!-- 10 start --> */}
          <div>
            <div className="n20-box">
              <h4 className="bb-dashed-n40">10 Stars</h4>
              <Rating onChange={handleChange} classes={{ icon: 'text-3xl' }} max={10} value={value10} name="simple-controlled" />
            </div>
          </div>
          {/* <!-- Custom icon set --> */}
          <div>
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Custom Icon Set</h4>
              <Rating classes={{ icon: 'text-3xl' }} name="highlight-selected-only" defaultValue={2} IconContainerComponent={IconContainer} getLabelText={(value: number) => customIcons[value].label} highlightSelectedOnly />
            </div>
          </div>
          {/* <!-- Hover feedback --> */}
          <div>
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Hover Feedback</h4>
              <div className="flex items-center gap-3">
                <Rating
                  name="hover-feedback"
                  classes={{ icon: 'text-3xl' }}
                  value={value}
                  precision={0.5}
                  getLabelText={getLabelText}
                  onChange={(event, newValue) => {
                    setValue(newValue as number)
                  }}
                  onChangeActive={(event, newHover) => {
                    setHover(newHover as number)
                  }}
                />
                {value !== null && <Box sx={{ ml: 2 }}>{labels[hover !== -1 ? hover : value]}</Box>}
              </div>
            </div>
          </div>

          {/* <!-- half ratings --> */}
          <div>
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Half Ratings</h4>
              <Rating name="half-rating-read" classes={{ icon: 'text-3xl' }} defaultValue={2.5} precision={0.5} />
            </div>
          </div>
          {/* <!-- Sizes --> */}
          <div>
            <div className="n20-box">
              <h4 className="bb-dashed-n40">Sizes</h4>
              <Stack spacing={2}>
                <Rating classes={{ icon: 'text-lg' }} name="size-small" defaultValue={2} size="small" />
                <Rating classes={{ icon: 'text-2xl' }} name="size-medium" defaultValue={2} />
                <Rating classes={{ icon: 'text-3xl' }} name="size-large" defaultValue={2} size="large" />
              </Stack>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default StarRating
