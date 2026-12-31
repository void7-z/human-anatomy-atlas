# Neural atlas references and scope

The atlas shows major brain and spinal pathways, all twelve cranial nerve pairs, 31 paired spinal levels, selected peripheral branches and autonomic routes. It models a common adult pattern with predominantly motor C1 nerves and a fused inferior cervical and first thoracic sympathetic ganglion on each side. These features vary between people.

## Reading the connections

- Parent links let the viewer trace a pathway toward a central structure. Sensory signals often travel toward the parent and motor signals away from it. A functional link represents a relay or shared pathway without a separately drawn connecting segment.
- A single line can represent a bundle, a plexus or a group of fibres. Individual axons, intramural ganglia, fine terminal branches and detailed synaptic circuits fall outside the model.
- The original cord display group includes spinal roots through the short mixed spinal nerves. These peripheral structures remain in that display group for compatibility. Older grouped cauda equina names resolve to representative L2, L4 and S1 ventral roots. Individual roots are searchable by spinal level.

## Regional references

- NCBI Bookshelf describes [cranial nerve I](https://www.ncbi.nlm.nih.gov/books/NBK556051/) and [olfactory projections](https://www.ncbi.nlm.nih.gov/books/NBK55967/) that reach primary olfactory cortex without an initial thalamic relay.
- See [brachial and lumbosacral plexuses](https://www.ncbi.nlm.nih.gov/books/NBK554335/), the [lumbosacral trunk](https://www.ncbi.nlm.nih.gov/books/NBK539878/) and the [thoracic wall](https://www.ncbi.nlm.nih.gov/books/NBK535414/) for regional spinal nerve distributions.
- The [autonomic nervous system](https://www.ncbi.nlm.nih.gov/books/NBK539845/) and [splanchnic nerves](https://www.ncbi.nlm.nih.gov/books/NBK560504/) chapters describe craniosacral and thoracolumbar outflow. The [celiac plexus review](https://pmc.ncbi.nlm.nih.gov/articles/PMC5730442/) describes connections to the upper abdominal organs.

## Verification limits

Run `node tests/pathway-audit.mjs` to check connectivity, geometry and legacy names. Tube thicknesses and positions are illustrative. Automated checks cannot validate every anatomical course or establish clinical accuracy. This model is unsuitable for planning procedures.
