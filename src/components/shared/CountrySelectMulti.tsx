import { cn } from '@/utils/cn'
import React from 'react'
import Select, { components, MultiValueProps, OptionProps } from 'react-select'
const countryOptions: CountryOption[] = [
  { value: 'cn', label: 'China', flagUrl: 'https://flagcdn.com/cn.svg' },
  { value: 'in', label: 'India', flagUrl: 'https://flagcdn.com/in.svg' },
  { value: 'us', label: 'United States', flagUrl: 'https://flagcdn.com/us.svg' },
  { value: 'id', label: 'Indonesia', flagUrl: 'https://flagcdn.com/id.svg' },
  { value: 'pk', label: 'Pakistan', flagUrl: 'https://flagcdn.com/pk.svg' },
  { value: 'br', label: 'Brazil', flagUrl: 'https://flagcdn.com/br.svg' },
  { value: 'ng', label: 'Nigeria', flagUrl: 'https://flagcdn.com/ng.svg' },
  { value: 'bd', label: 'Bangladesh', flagUrl: 'https://flagcdn.com/bd.svg' },
  { value: 'ru', label: 'Russia', flagUrl: 'https://flagcdn.com/ru.svg' },
  { value: 'mx', label: 'Mexico', flagUrl: 'https://flagcdn.com/mx.svg' },
  { value: 'jp', label: 'Japan', flagUrl: 'https://flagcdn.com/jp.svg' },
  { value: 'et', label: 'Ethiopia', flagUrl: 'https://flagcdn.com/et.svg' },
  { value: 'ph', label: 'Philippines', flagUrl: 'https://flagcdn.com/ph.svg' },
  { value: 'eg', label: 'Egypt', flagUrl: 'https://flagcdn.com/eg.svg' },
  { value: 'vn', label: 'Vietnam', flagUrl: 'https://flagcdn.com/vn.svg' },
  { value: 'cd', label: 'DR Congo', flagUrl: 'https://flagcdn.com/cd.svg' },
  { value: 'tr', label: 'Turkey', flagUrl: 'https://flagcdn.com/tr.svg' },
  { value: 'ir', label: 'Iran', flagUrl: 'https://flagcdn.com/ir.svg' },
  { value: 'de', label: 'Germany', flagUrl: 'https://flagcdn.com/de.svg' },
  { value: 'th', label: 'Thailand', flagUrl: 'https://flagcdn.com/th.svg' },
  { value: 'gb', label: 'United Kingdom', flagUrl: 'https://flagcdn.com/gb.svg' },
  { value: 'fr', label: 'France', flagUrl: 'https://flagcdn.com/fr.svg' },
  { value: 'it', label: 'Italy', flagUrl: 'https://flagcdn.com/it.svg' },
  { value: 'tz', label: 'Tanzania', flagUrl: 'https://flagcdn.com/tz.svg' },
  { value: 'za', label: 'South Africa', flagUrl: 'https://flagcdn.com/za.svg' },
  { value: 'mm', label: 'Myanmar', flagUrl: 'https://flagcdn.com/mm.svg' },
  { value: 'kr', label: 'South Korea', flagUrl: 'https://flagcdn.com/kr.svg' },
  { value: 'co', label: 'Colombia', flagUrl: 'https://flagcdn.com/co.svg' },
  { value: 'ke', label: 'Kenya', flagUrl: 'https://flagcdn.com/ke.svg' },
  { value: 'es', label: 'Spain', flagUrl: 'https://flagcdn.com/es.svg' },
  { value: 'ar', label: 'Argentina', flagUrl: 'https://flagcdn.com/ar.svg' },
  { value: 'ug', label: 'Uganda', flagUrl: 'https://flagcdn.com/ug.svg' },
  { value: 'ua', label: 'Ukraine', flagUrl: 'https://flagcdn.com/ua.svg' },
  { value: 'sd', label: 'Sudan', flagUrl: 'https://flagcdn.com/sd.svg' },
  { value: 'iq', label: 'Iraq', flagUrl: 'https://flagcdn.com/iq.svg' },
  { value: 'pl', label: 'Poland', flagUrl: 'https://flagcdn.com/pl.svg' },
  { value: 'ca', label: 'Canada', flagUrl: 'https://flagcdn.com/ca.svg' },
  { value: 'ma', label: 'Morocco', flagUrl: 'https://flagcdn.com/ma.svg' },
  { value: 'uz', label: 'Uzbekistan', flagUrl: 'https://flagcdn.com/uz.svg' },
  { value: 'sa', label: 'Saudi Arabia', flagUrl: 'https://flagcdn.com/sa.svg' },
  { value: 'af', label: 'Afghanistan', flagUrl: 'https://flagcdn.com/af.svg' },
  { value: 've', label: 'Venezuela', flagUrl: 'https://flagcdn.com/ve.svg' },
  { value: 'my', label: 'Malaysia', flagUrl: 'https://flagcdn.com/my.svg' },
  { value: 'ao', label: 'Angola', flagUrl: 'https://flagcdn.com/ao.svg' },
  { value: 'gh', label: 'Ghana', flagUrl: 'https://flagcdn.com/gh.svg' },
  { value: 'mz', label: 'Mozambique', flagUrl: 'https://flagcdn.com/mz.svg' },
  { value: 'np', label: 'Nepal', flagUrl: 'https://flagcdn.com/np.svg' },
  { value: 'ye', label: 'Yemen', flagUrl: 'https://flagcdn.com/ye.svg' },
  { value: 'mg', label: 'Madagascar', flagUrl: 'https://flagcdn.com/mg.svg' },
  { value: 'cm', label: 'Cameroon', flagUrl: 'https://flagcdn.com/cm.svg' },
  { value: 'ci', label: 'Ivory Coast', flagUrl: 'https://flagcdn.com/ci.svg' },
  { value: 'au', label: 'Australia', flagUrl: 'https://flagcdn.com/au.svg' },
  { value: 'ne', label: 'Niger', flagUrl: 'https://flagcdn.com/ne.svg' },
  { value: 'lk', label: 'Sri Lanka', flagUrl: 'https://flagcdn.com/lk.svg' },
  { value: 'bf', label: 'Burkina Faso', flagUrl: 'https://flagcdn.com/bf.svg' },
  { value: 'ml', label: 'Mali', flagUrl: 'https://flagcdn.com/ml.svg' },
  { value: 'ro', label: 'Romania', flagUrl: 'https://flagcdn.com/ro.svg' },
  { value: 'mw', label: 'Malawi', flagUrl: 'https://flagcdn.com/mw.svg' },
  { value: 'cl', label: 'Chile', flagUrl: 'https://flagcdn.com/cl.svg' },
  { value: 'kz', label: 'Kazakhstan', flagUrl: 'https://flagcdn.com/kz.svg' },
  { value: 'zm', label: 'Zambia', flagUrl: 'https://flagcdn.com/zm.svg' },
  { value: 'sy', label: 'Syria', flagUrl: 'https://flagcdn.com/sy.svg' },
  { value: 'ec', label: 'Ecuador', flagUrl: 'https://flagcdn.com/ec.svg' },
  { value: 'sn', label: 'Senegal', flagUrl: 'https://flagcdn.com/sn.svg' },
  { value: 'kh', label: 'Cambodia', flagUrl: 'https://flagcdn.com/kh.svg' },
  { value: 'td', label: 'Chad', flagUrl: 'https://flagcdn.com/td.svg' },
  { value: 'so', label: 'Somalia', flagUrl: 'https://flagcdn.com/so.svg' },
  { value: 'zw', label: 'Zimbabwe', flagUrl: 'https://flagcdn.com/zw.svg' },
  { value: 'gn', label: 'Guinea', flagUrl: 'https://flagcdn.com/gn.svg' },
  { value: 'rw', label: 'Rwanda', flagUrl: 'https://flagcdn.com/rw.svg' },
  { value: 'bj', label: 'Benin', flagUrl: 'https://flagcdn.com/bj.svg' },
  { value: 'bi', label: 'Burundi', flagUrl: 'https://flagcdn.com/bi.svg' },
  { value: 'tn', label: 'Tunisia', flagUrl: 'https://flagcdn.com/tn.svg' },
  { value: 'bo', label: 'Bolivia', flagUrl: 'https://flagcdn.com/bo.svg' },
  { value: 'be', label: 'Belgium', flagUrl: 'https://flagcdn.com/be.svg' },
  { value: 'ht', label: 'Haiti', flagUrl: 'https://flagcdn.com/ht.svg' },
  { value: 'cu', label: 'Cuba', flagUrl: 'https://flagcdn.com/cu.svg' },
  { value: 'ss', label: 'South Sudan', flagUrl: 'https://flagcdn.com/ss.svg' },
  { value: 'do', label: 'Dominican Republic', flagUrl: 'https://flagcdn.com/do.svg' },
  { value: 'cz', label: 'Czech Republic', flagUrl: 'https://flagcdn.com/cz.svg' },
  { value: 'gr', label: 'Greece', flagUrl: 'https://flagcdn.com/gr.svg' },
  { value: 'jo', label: 'Jordan', flagUrl: 'https://flagcdn.com/jo.svg' },
  { value: 'pt', label: 'Portugal', flagUrl: 'https://flagcdn.com/pt.svg' },
  { value: 'az', label: 'Azerbaijan', flagUrl: 'https://flagcdn.com/az.svg' },
  { value: 'se', label: 'Sweden', flagUrl: 'https://flagcdn.com/se.svg' },
  { value: 'hn', label: 'Honduras', flagUrl: 'https://flagcdn.com/hn.svg' },
  { value: 'ae', label: 'United Arab Emirates', flagUrl: 'https://flagcdn.com/ae.svg' },
  { value: 'hu', label: 'Hungary', flagUrl: 'https://flagcdn.com/hu.svg' },
  { value: 'tj', label: 'Tajikistan', flagUrl: 'https://flagcdn.com/tj.svg' },
  { value: 'by', label: 'Belarus', flagUrl: 'https://flagcdn.com/by.svg' },
  { value: 'at', label: 'Austria', flagUrl: 'https://flagcdn.com/at.svg' },
  { value: 'pg', label: 'Papua New Guinea', flagUrl: 'https://flagcdn.com/pg.svg' },
  { value: 'rs', label: 'Serbia', flagUrl: 'https://flagcdn.com/rs.svg' },
  { value: 'ch', label: 'Switzerland', flagUrl: 'https://flagcdn.com/ch.svg' },
  { value: 'il', label: 'Israel', flagUrl: 'https://flagcdn.com/il.svg' },
  { value: 'tg', label: 'Togo', flagUrl: 'https://flagcdn.com/tg.svg' },
  { value: 'sl', label: 'Sierra Leone', flagUrl: 'https://flagcdn.com/sl.svg' },
  { value: 'la', label: 'Laos', flagUrl: 'https://flagcdn.com/la.svg' },
  { value: 'pr', label: 'Paraguay', flagUrl: 'https://flagcdn.com/pr.svg' },
  { value: 'bg', label: 'Bulgaria', flagUrl: 'https://flagcdn.com/bg.svg' },
  { value: 'ly', label: 'Libya', flagUrl: 'https://flagcdn.com/ly.svg' },
  { value: 'lb', label: 'Lebanon', flagUrl: 'https://flagcdn.com/lb.svg' },
  { value: 'ni', label: 'Nicaragua', flagUrl: 'https://flagcdn.com/ni.svg' },
  { value: 'kg', label: 'Kyrgyzstan', flagUrl: 'https://flagcdn.com/kg.svg' }
]

interface CountryOption {
  value: string
  label: string
  flagUrl: string
}

const FlagOption: React.FC<OptionProps<CountryOption>> = (props) => {
  return (
    <components.Option {...props} className={cn('!flex items-center gap-2 bg-neutral-0 dark:bg-neutral-904 hover:!bg-primary-300/10 focus:!border-none')}>
      <img src={props.data.flagUrl} alt={props.data.label} className="size-6 rounded-full shrink-0 object-cover object-center" />
      {props.data.label}
    </components.Option>
  )
}

const FlagSingleValue: React.FC<MultiValueProps<CountryOption>> = (props) => {
  return (
    <components.MultiValue {...props} className={cn('!rounded-lg py-1 !text-xs dark:text-neutral-20 flex gap-1 items-center px-2')}>
      <img src={props.data.flagUrl} alt={props.data.label} className="size-4 rounded-full shrink-0 object-cover object-center" />

      <components.MultiValueRemove {...props}></components.MultiValueRemove>
    </components.MultiValue>
  )
}

interface CountrySelectMultiProps {
  defaultValue?: CountryOption[]
  controlClassName?: string
  placeholder?: string
}

const CountrySelectMulti: React.FC<CountrySelectMultiProps> = ({ defaultValue, controlClassName, placeholder }) => {
  return (
    <Select
      isMulti
      defaultValue={defaultValue}
      placeholder={placeholder}
      classNames={{
        control: (state) => {
          return cn('bg-neutral-0 dark:bg-neutral-904 px-2 xl:py-1 !rounded-xl border-neutral-30 focus:!outline-none dark:border-neutral-500 hover:!border-primary-300', state.isFocused && '!shadow-none !border-primary-300', controlClassName)
        },
        menu: (state) => {
          return 'bg-neutral-0 dark:bg-neutral-904'
        },
        multiValue(props) {
          return cn('!rounded-xl flex gap-1 !bg-primary-50 dark:text-neutral-20 items-center px-1.5')
        },
        multiValueRemove(props) {
          return cn('!rounded-full !bg-primary-100 hover:!bg-primary-300 duration-300 !size-[18px]  !text-neutral-0')
        }
      }}
      options={countryOptions}
      components={{ Option: FlagOption, MultiValue: FlagSingleValue, IndicatorSeparator: () => null }}
    />
  )
}

export default CountrySelectMulti
