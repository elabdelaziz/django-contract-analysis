from django.db import models
from wagtail.models import Page
from wagtail.fields import RichTextField, StreamField
from wagtail import blocks
from wagtail.images.blocks import ImageChooserBlock
from wagtail.admin.panels import FieldPanel

class CalloutBlock(blocks.StructBlock):
    type = blocks.ChoiceBlock(choices=[
        ('info', 'Info'),
        ('warning', 'Warning'),
        ('danger', 'Danger'),
    ])
    text = blocks.RichTextBlock()

    class Meta:
        template = 'cms/blocks/callout_block.html'
        icon = 'warning'

class HelpIndexPage(Page):
    intro = RichTextField(blank=True)

    content_panels = Page.content_panels + [
        FieldPanel('intro', classname="full")
    ]

    subpage_types = ['cms.HelpDetailPage']

class HelpDetailPage(Page):
    body = StreamField([
        ('rich_text', blocks.RichTextBlock()),
        ('code', blocks.StructBlock([
            ('language', blocks.CharBlock()),
            ('code', blocks.TextBlock()),
        ])),
        ('image', ImageChooserBlock()),
        ('callout', CalloutBlock()),
    ], use_json_field=True)

    content_panels = Page.content_panels + [
        FieldPanel('body'),
    ]

    parent_page_types = ['cms.HelpIndexPage']