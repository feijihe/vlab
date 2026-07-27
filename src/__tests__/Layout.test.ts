import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Layout, LayoutItem } from '@/components'

describe('Layout', () => {
  it('renders as a container', () => {
    const wrapper = mount(Layout)
    expect(wrapper.find('.vlab-layout').exists()).toBe(true)
  })

  it('renders slot content', () => {
    const wrapper = mount(Layout, {
      slots: { default: '<span>content</span>' },
    })
    expect(wrapper.text()).toBe('content')
  })

  it('applies custom width', () => {
    const wrapper = mount(Layout, {
      props: { width: 800 },
    })
    const el = wrapper.find('.vlab-layout').element as HTMLElement
    expect(el.style.width).toBe('800px')
  })

  it('uses 100% width by default', () => {
    const wrapper = mount(Layout)
    const el = wrapper.find('.vlab-layout').element as HTMLElement
    expect(el.style.width).toBe('')
  })
})

describe('LayoutItem', () => {
  it('renders slot content', () => {
    const wrapper = mount(LayoutItem, {
      props: { w: 50, h: 50, x: 0, y: 0 },
      slots: { default: '<div class="inner">item</div>' },
    })
    expect(wrapper.find('.inner').exists()).toBe(true)
    expect(wrapper.text()).toBe('item')
  })

  it('applies position and size from props', () => {
    const wrapper = mount(LayoutItem, {
      props: { w: 30, h: 40, x: 10, y: 20 },
    })
    const el = wrapper.find('.vlab-layout-item').element as HTMLElement
    expect(el.style.left).toBe('10px')
    expect(el.style.top).toBe('20px')
    expect(el.style.width).toBe('30px')
    expect(el.style.height).toBe('40px')
  })

  it('has static class when static prop is true', () => {
    const wrapper = mount(LayoutItem, {
      props: { w: 50, h: 50, x: 0, y: 0, static: true },
    })
    expect(wrapper.find('.vlab-layout-item--static').exists()).toBe(true)
  })

  it('shows resize handle when resizable', () => {
    const wrapper = mount(LayoutItem, {
      props: { w: 50, h: 50, x: 0, y: 0 },
    })
    expect(wrapper.find('.vlab-layout-item__resize-handle').exists()).toBe(true)
  })

  it('hides resize handle when resizable is false', () => {
    const wrapper = mount(LayoutItem, {
      props: { w: 50, h: 50, x: 0, y: 0, resizable: false },
    })
    expect(wrapper.find('.vlab-layout-item__resize-handle').exists()).toBe(false)
  })

  it('hides resize handle when static', () => {
    const wrapper = mount(LayoutItem, {
      props: { w: 50, h: 50, x: 0, y: 0, static: true },
    })
    expect(wrapper.find('.vlab-layout-item__resize-handle').exists()).toBe(false)
  })
})
