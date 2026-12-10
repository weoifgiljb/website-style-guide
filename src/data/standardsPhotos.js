const photos = import.meta.glob('../assets/standards/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default'
})

export function standardsPhoto(name) {
  return photos['../assets/standards/' + name + '.jpg']
}
