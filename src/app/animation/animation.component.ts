import { Component, AfterViewInit } from '@angular/core';
import anime from 'animejs/lib/anime.es';

export interface SvgPath {
  d: string;
  dataD?: string;
  id?: string;
}

export type OutlineShape =
  | { kind: 'path'; d: string; className: string }
  | { kind: 'line'; x1: string; y1: string; x2: string; y2: string; className: string }
  | { kind: 'polyline'; points: string; className: string };

const p = (d: string, className: string): OutlineShape => ({ kind: 'path', d, className });
const l = (x1: string, y1: string, x2: string, y2: string, className: string): OutlineShape => ({
  kind: 'line',
  x1,
  y1,
  x2,
  y2,
  className,
});
const pl = (points: string, className: string): OutlineShape => ({ kind: 'polyline', points, className });

@Component({
  selector: 'app-animation',
  templateUrl: './animation.component.html',
  styleUrls: ['./animation.component.css'],
})
export class AnimationComponent implements AfterViewInit {
  readonly stripesLeft: SvgPath[] = [
    { d: 'M7,28 L230,28 L202,0 L4,0 L32,28 Z', dataD: 'M32,28 L230,28 L202,0 L4,0 L32,28 Z' },
    { d: 'M32,60 L230,60 L202,32 L4,32 L32,60 Z', dataD: 'M57,60 L255,60 L227,32 L29,32 L57,60 Z' },
    { d: 'M57,92 L255,92 L227,64 L29,64 L57,92 Z', dataD: 'M82,92 L280,92 L252,64 L54,64 L82,92 Z' },
    { d: 'M82,124 L280,124 L252,96 L54,96 L82,124 Z', dataD: 'M107,124 L305,124 L277,96 L79,96 L107,124 Z' },
  ];

  readonly stripesRight: SvgPath[] = [
    { d: 'M740,28 L937,28 L965,0 L767,0 L740,28 Z', dataD: 'M715,28 L912,28 L940,0 L742,0 L715,28 Z' },
    { d: 'M715,60 L912,60 L940,32 L742,32 L715,60 Z', dataD: 'M690,60 L887,60 L915,32 L717,32 L690,60 Z' },
    { d: 'M690,92 L887,92 L915,64 L717,64 L690,92 Z', dataD: 'M665,92 L862,92 L890,64 L692,64 L665,92 Z' },
    { d: 'M665,124 L862,124 L890,96 L692,96 L665,124 Z', dataD: 'M640,124 L837,124 L865,96 L667,96 L640,124 Z' },
  ];

  readonly katakana: SvgPath[] = [
    { d: 'M400,0 L427,0 L427,28 L400,28 Z', dataD: 'M400,0 L427,0 L427,28 L400,28 Z' },
    { d: 'M455,0 L482,0 L482,28 L455,28 Z', dataD: 'M480,0 L507,0 L507,28 L480,28 Z' },
    { d: 'M510,0 L537,0 L537,28 L510,28 Z', dataD: 'M535,0 L562,0 L562,28 L535,28 Z' },
    { d: 'M400,32 L427,32 L427,60 L400,60 Z', dataD: 'M425,32 L452,32 L452,60 L425,60 Z' },
    { d: 'M455,32 L482,32 L482,60 L455,60 Z', dataD: 'M480,32 L507,32 L507,60 L480,60 Z' },
    { d: 'M510,32 L537,32 L537,60 L510,60 Z', dataD: 'M535,32 L562,32 L562,60 L535,60 Z' },
    { d: 'M400,64 L427,64 L427,92 L400,92 Z', dataD: 'M425,64 L452,64 L452,92 L425,92 Z' },
    { d: 'M455,64 L482,64 L482,92 L455,92 Z', dataD: 'M480,64 L507,64 L507,92 L480,92 Z' },
    { d: 'M510,64 L537,64 L537,92 L510,92 Z', dataD: 'M535,64 L562,64 L562,92 L535,92 Z' },
    { d: 'M400,96 L427,96 L427,124 L400,124 Z', dataD: 'M425,96 L452,96 L452,124 L425,124 Z' },
    { d: 'M455,96 L482,96 L482,124 L455,124 Z', dataD: 'M480,96 L507,96 L507,124 L480,124 Z' },
    { d: 'M510,96 L537,96 L537,124 L510,124 Z', dataD: 'M535,96 L562,96 L562,124 L535,124 Z' },
    { d: 'M317,0 L344,0 L344,28 L317,28 Z', dataD: 'M342,0 L369,0 L369,28 L342,28 Z' },
    { d: 'M317,32 L344,32 L344,60 L317,60 Z', dataD: 'M342,32 L369,32 L369,60 L342,32 Z' },
    { d: 'M317,64 L344,64 L344,92 L317,92 Z', dataD: 'M342,64 L369,64 L369,92 L342,64 Z' },
    { d: 'M317,96 L344,96 L344,124 L317,124 Z', dataD: 'M342,96 L369,96 L369,124 L342,96 Z' },
    { d: 'M372,0 L399,0 L399,28 L372,28 Z', dataD: 'M397,0 L424,0 L424,28 L397,28 Z' },
    { d: 'M372,32 L399,32 L399,60 L372,60 Z', dataD: 'M397,32 L424,32 L424,60 L397,60 Z' },
    { d: 'M372,64 L399,64 L399,92 L372,92 Z', dataD: 'M397,64 L424,64 L424,92 L397,64 Z' },
    { d: 'M372,96 L399,96 L399,124 L372,124 Z', dataD: 'M397,96 L424,96 L424,124 L397,96 Z' },
    { d: 'M427,0 L454,0 L454,28 L427,28 Z', dataD: 'M452,0 L479,0 L479,28 L452,28 Z' },
    { d: 'M427,32 L454,32 L454,60 L427,60 Z', dataD: 'M452,32 L479,32 L479,60 L452,60 Z' },
    { d: 'M427,64 L454,64 L454,92 L427,92 Z', dataD: 'M452,64 L479,64 L479,92 L452,64 Z' },
    { d: 'M427,96 L454,96 L454,124 L427,124 Z', dataD: 'M452,96 L479,96 L479,124 L452,96 Z' },
    { d: 'M482,0 L509,0 L509,28 L482,28 Z', dataD: 'M507,0 L534,0 L534,28 L507,28 Z' },
    { d: 'M482,32 L509,32 L509,60 L482,60 Z', dataD: 'M507,32 L534,32 L534,60 L507,60 Z' },
    { d: 'M482,64 L509,64 L509,92 L482,92 Z', dataD: 'M507,64 L534,64 L534,92 L507,92 Z' },
    { d: 'M482,96 L509,96 L509,124 L482,124 Z', dataD: 'M507,96 L534,96 L534,124 L507,96 Z' },
    { d: 'M537,0 L564,0 L564,28 L537,28 Z', dataD: 'M562,0 L589,0 L589,28 L562,28 Z' },
    { d: 'M537,32 L564,32 L564,60 L537,60 Z', dataD: 'M562,32 L589,32 L589,60 L562,60 Z' },
    { d: 'M537,64 L564,64 L564,92 L537,92 Z', dataD: 'M562,64 L589,64 L589,92 L562,92 Z' },
    { d: 'M537,96 L564,96 L564,124 L537,124 Z', dataD: 'M562,96 L589,96 L589,124 L562,96 Z' },
    { d: 'M592,0 L619,0 L619,28 L592,28 Z', dataD: 'M617,0 L644,0 L644,28 L617,28 Z' },
    { d: 'M592,32 L619,32 L619,60 L592,60 Z', dataD: 'M617,32 L644,32 L644,60 L617,60 Z' },
    { d: 'M592,64 L619,64 L619,92 L592,92 Z', dataD: 'M617,64 L644,64 L644,92 L617,92 Z' },
    { d: 'M592,96 L619,96 L619,124 L592,124 Z', dataD: 'M617,96 L644,96 L644,124 L617,96 Z' },
    { d: 'M479,64 L559,64 L587,92 L507,92 L482,92 Z', dataD: 'M479,64 L559,64 L587,92 L507,92 Z' },
    { d: 'M554,59 L474,59 L473,60 L553,60 L554,59 Z', dataD: 'M617,0 L537,0 L477,60 L557,60 Z' },
  ];

  readonly textFills: SvgPath[] = [
    {
      id: 'a',
      d: 'M269.65,228.15v13.835l11.068,11.068h55.341l11.068-11.068v-35.971l-11.068-11.069h-52.575l-13.833,13.835h63.639v30.438 h-49.806v-8.301h27.671l13.835-13.837h-44.272L269.65,228.15z',
      dataD: 'M32,28 L230,28 L202,0 L4,0 L32,28 Z',
    },
    {
      id: 'n',
      d: 'M416.673,230.918l17.551,22.136h-15.155l0.01-17.759-22.136-32.022l-0.025,22.136h-13.835v-47.039l11.069-11.069h55.341l12.389,12.405L416.673,230.918z M375.459,217.082h33.663l6.077-8.321-45.937,0.019v8.301H375.459z',
    },
    { id: 'i', d: 'M477.176,208.782v44.271h-13.835v-44.271h-8.296l-13.84-13.835h58.107l-13.869,13.835H477.176z' },
    {
      id: 'm',
      d: 'M573.547,253.054l11.068-11.068v-47.04h-13.833v44.273h-21.598h-29.057v-44.273h-13.835v47.04l11.069,11.068H573.547z',
    },
    {
      id: 'e',
      d: 'M652.841,230.918l17.552,22.136h-15.155l0.01-17.76-22.136-32.021l-0.025,22.136h-13.835v-47.039l11.069-11.069h55.341l12.389,12.405L652.841,230.918z M611.627,217.082h33.663l6.077-8.321-45.938,0.019v8.301H611.627z',
    },
    {
      id: 'r',
      d: 'M754.85,239.219l-13.835,13.835h-52.573l-11.068-11.069v-35.971l11.068-11.069h55.341l11.068,11.069L754.85,239.219 L754.85,239.219z M741.015,208.782h-49.807v30.437l49.764-0.048L741.015,208.782z',
    },
  ];

  readonly outline: OutlineShape[] = [
    p('M269.65,228.15v13.834', 'line vert'),
    p('M283.484,194.945l-13.833,13.835', 'line vert'),
    p('M283.484,239.218v-8.301', 'line diag-right'),
    p('M269.65,241.984l11.068,11.068', 'line diag-left'),
    p('M280.717,217.081-11.067,11.07', 'line diag-right'),
    p('M336.059,194.945h-52.575', 'line hori'),
    p('M324.989,217.08h-44.272', 'line hori'),
    p('M283.484,230.917h27.67', 'line hori'),
    p('M333.29,239.218h-49.806', 'line hori'),
    p('M280.718,253.053h55.341', 'line hori'),
    p('M269.651,208.78h63.639', 'line hori'),
    p('M311.154,230.917l13.835-13.837', 'line diag-right'),
    p('M333.29,208.78v30.438', 'line vert'),
    p('M347.127,206.014l-11.068-11.069', 'line diag-left'),
    p('M336.059,253.053l11.068-11.068', 'line diag-right'),
    p('M347.127,241.984v-35.97', 'line vert'),
    l('355.428', '253.055', '355.428', '206.015', 'line vert'),
    l('369.262', '208.781', '369.262', '217.082', 'line vert'),
    l('355.428', '206.015', '366.497', '194.946', 'line vert'),
    l('369.263', '253.055', '355.428', '253.055', 'line hori'),
    l('369.263', '253.055', '369.273', '235.296', 'line vert'),
    l('369.273', '235.296', '396.943', '203.273', 'line diag-right'),
    l('369.263', '217.082', '409.122', '217.082', 'line hori'),
    l('409.122', '217.082', '415.199', '208.761', 'line diag-right'),
    l('415.199', '208.761', '369.262', '208.781', 'line hori'),
    l('416.673', '230.918', '434.224', '253.054', 'line diag-right'),
    l('434.224', '253.054', '419.069', '253.054', 'line hori'),
    l('419.069', '253.054', '419.079', '235.295', 'line vert'),
    l('419.079', '235.295', '396.943', '203.273', 'line diag-left'),
    l('396.943', '203.273', '396.918', '225.409', 'line vert'),
    l('396.918', '225.409', '383.083', '225.409', 'line hori'),
    l('383.083', '225.409', '383.083', '178.37', 'line vert'),
    l('383.083', '178.37', '394.152', '167.301', 'line diag-right'),
    l('394.152', '167.301', '449.493', '167.301', 'line hori'),
    l('449.493', '167.301', '461.882', '179.706', 'line diag-right'),
    l('461.882', '179.706', '416.673', '230.918', 'line diag-left'),
    l('369.262', '225.383', '409.122', '225.383', 'line hori'),
    l('463.341', '208.782', '463.341', '253.053', 'line vert'),
    l('463.341', '253.053', '477.176', '253.053', 'line hori'),
    l('477.176', '253.053', '477.176', '208.782', 'line vert'),
    l('463.341', '208.782', '455.045', '208.782', 'line hori'),
    l('455.045', '208.782', '441.205', '194.947', 'line diag-left'),
    l('441.205', '194.947', '499.312', '194.947', 'line hori'),
    l('499.312', '194.947', '485.443', '208.782', 'line diag-left'),
    l('485.443', '208.782', '477.176', '208.782', 'line hori'),
    p('M506.28,205.986v47.04', 'line vert'),
    p('M506.28,253.054l11.069,11.068', 'line diag-right'),
    p('M517.349,264.122h56.198', 'line hori'),
    p('M573.547,264.122l11.068-11.068', 'line diag-right'),
    p('M584.615,253.054v-47.04', 'line vert'),
    p('M584.615,206.014l-13.833,13.835', 'line diag-left'),
    p('M570.782,219.849v44.273', 'line vert'),
    p('M570.782,264.122h-21.598', 'line hori'),
    p('M549.184,264.122v-44.273', 'line vert'),
    p('M549.184,219.849h-29.057', 'line hori'),
    p('M520.127,219.849v44.273', 'line vert'),
    p('M520.127,264.122h-2.778', 'line hori'),
    p('M506.28,205.986l13.847,13.863', 'line diag-right'),
    p('M592.596,253.055v-47.04', 'line vert'),
    p('M592.596,206.015l11.069-11.069', 'line diag-right'),
    p('M603.665,194.946h55.341', 'line hori'),
    p('M659.006,194.946l12.389,12.405', 'line diag-right'),
    p('M671.395,207.351l-45.209,51.212', 'line diag-left'),
    p('M652.841,230.918l17.552,22.136', 'line diag-right'),
    p('M670.393,253.054h-15.155', 'line hori'),
    p('M655.238,253.054l0.01-17.76', 'line vert'),
    p('M655.248,235.294l-22.136-32.021', 'line diag-left'),
    p('M633.112,203.273l-0.025,22.136', 'line vert'),
    p('M633.087,225.409h-13.835', 'line hori'),
    p('M619.252,225.409v-47.039', 'line vert'),
    p('M619.252,178.37l-11.069,11.069', 'line diag-left'),
    p('M608.183,189.439h-15.587', 'line hori'),
    p('M578.761,217.082h33.663', 'line hori'),
    p('M612.424,217.082l6.077-8.321', 'line diag-right'),
    p('M618.501,208.761l-45.938,0.019', 'line hori'),
    p('M572.563,208.78v8.301', 'line vert'),
    p('M572.563,217.081h5.198', 'line hori'),
    p('M578.761,225.383h33.663', 'line hori'),
    p('M678.374,253.054h-52.573', 'line hori'),
    p('M625.801,253.054l-11.068-11.069', 'line diag-left'),
    p('M614.733,241.985v-35.971', 'line vert'),
    p('M614.733,206.014l11.068-11.069', 'line diag-right'),
    p('M625.801,194.945h55.341', 'line hori'),
    p('M681.142,194.945l11.068,11.069', 'line diag-right'),
    p('M692.21,206.014v33.205', 'line vert'),
    p('M692.21,239.219l-13.835,13.835', 'line diag-left'),
    p('M667.374,208.782h-49.807', 'line hori'),
    p('M617.567,208.782v30.437', 'line vert'),
    p('M617.567,239.219l49.764-0.048', 'line hori'),
    p('M667.331,239.171v-30.389', 'line vert'),
  ];

  ngAfterViewInit() {
    this.create_animation();
  }

  create_animation() {
    const logoAnimation = anime.timeline({
      direction: 'alternate',
      loop: true,
    });
    const timeline2 = anime.timeline({
      direction: 'alternate',
      loop: true,
    });
    timeline2.add({
      targets: '.stripes path',
      translateX: [-500, 0],
      opacity: { value: 1, duration: 100 },
      fill: '#F9C100',
      delay: (el: any, i: number) => 2000 + i * 75,
      duration: 2600,
      easing: 'easeOutExpo',
      offset: 0,
    });
    timeline2.add({
      targets: '.katakana path',
      translateX: [-1000, 0],
      fill: '#F9C100',
      delay: (el: any, i: number) => i * 20,
      duration: 800,
      easing: 'easeOutExpo',
      offset: 0,
    });
    timeline2.add({
      targets: '.text-fills path',
      opacity: [0, 1],
      fill: '#FFFFFF',
      delay: (el: any, i: number) => 3400 + i * 120,
      duration: 800,
      easing: 'easeOutExpo',
      offset: 0,
    });
    timeline2.add({
      targets: '.line',
      strokeDashoffset: [anime.setDashoffset, 0],
      stroke: '#000000',
      delay: (el: any, i: number) => 2500 + i * 25,
      duration: 800,
      easing: 'easeInOutSine',
      direction: 'alternate',
      loop: false,
      offset: 0,
    });
  }
}
